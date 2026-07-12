const express = require('express');
const cors = require('cors');
const { z } = require('zod');
const { initGateway, getContract } = require('./fabricConnection');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Identity Middleware
app.use((req, res, next) => {
    req.userId = req.headers['x-user-id'] || 'User1';
    next();
});

// Zod Schemas
const campaignSchema = z.object({
    id: z.string().optional(),
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    targetAmount: z.number().int().positive("Target amount must be a positive integer (cents)")
});

const pledgeSchema = z.object({
    amount: z.number().int().positive("Pledge amount must be a positive integer (cents)")
});

// In-memory mock state for UI demonstrations
let mockCampaigns = {
    'demo-1': {
        id: 'demo-1',
        title: 'Nexus Web3 Protocol',
        description: 'A revolutionary cross-chain interoperability protocol designed to unify decentralized finance ecosystems globally.',
        targetAmount: 5000000, 
        raisedAmount: 1250000,
        creator: 'User1',
        status: 'ACTIVE'
    },
    'demo-2': {
        id: 'demo-2',
        title: 'EcoStream: Clean Water AI',
        description: 'Building AI-powered affordable water filtration units that track purity levels on-chain for transparent impact reporting.',
        targetAmount: 2500000,
        raisedAmount: 450000,
        creator: 'EcoInitiative',
        status: 'ACTIVE'
    },
    'demo-3': {
        id: 'demo-3',
        title: 'Luna Garden: Space Agriculture',
        description: 'Sustainable hydroponic system designed for lunar environments, providing the first decentralized food source for space exploration.',
        targetAmount: 15000000,
        raisedAmount: 3200000,
        creator: 'LunaLabs',
        status: 'ACTIVE'
    },
    'demo-4': {
        id: 'demo-4',
        title: 'SolarNode Community Grid',
        description: 'Enabling local communities to build and share solar energy through a peer-to-peer micro-grid managed by smart contracts.',
        targetAmount: 7500000,
        raisedAmount: 6800000,
        creator: 'GreenGrid',
        status: 'ACTIVE'
    },
    'demo-5': {
        id: 'demo-5',
        title: 'EduQuest VR Learning',
        description: 'An immersive VR platform bringing history and science to life for students in remote areas through interactive modules.',
        targetAmount: 1200000,
        raisedAmount: 1200000,
        creator: 'GlobalEdu',
        status: 'FUNDED'
    }
};

function isMock() {
    return process.env.CONNECT_FABRIC !== 'true';
}

// Get all campaigns
app.get('/api/campaigns', async (req, res, next) => {
    try {
        if (isMock()) return res.json({ results: Object.values(mockCampaigns), count: Object.keys(mockCampaigns).length });
        
        const pageSize = req.query.pageSize || '10';
        const bookmark = req.query.bookmark || '';
        
        const contract = getContract();
        const resultBytes = await contract.evaluateTransaction('getAllCampaigns', pageSize, bookmark);
        const resultJson = new TextDecoder().decode(resultBytes);
        const result = JSON.parse(resultJson);
        res.json(result);
    } catch (error) {
        next(error);
    }
});

// Get specific campaign
app.get('/api/campaigns/:id', async (req, res, next) => {
    try {
        const campaignId = req.params.id;
        if (isMock()) {
            const campaign = mockCampaigns[campaignId];
            if (!campaign) throw new Error(`The campaign ${campaignId} does not exist`);
            return res.json(campaign);
        }

        const contract = getContract();
        const resultBytes = await contract.evaluateTransaction('getCampaign', campaignId);
        const resultJson = new TextDecoder().decode(resultBytes);
        const result = JSON.parse(resultJson);
        res.json(result);
    } catch (error) {
        next(error);
    }
});

// Create campaign
app.post('/api/campaigns', async (req, res, next) => {
    try {
        const validatedData = campaignSchema.parse(req.body);
        let { id, title, description, targetAmount } = validatedData;
        if (!id) id = `campaign-${Date.now()}`;
        
        if (isMock()) {
            mockCampaigns[id] = { id, title, description, targetAmount, raisedAmount: 0, creator: req.userId, status: 'ACTIVE' };
            return res.status(201).json({ message: 'Campaign created successfully', id });
        }

        const contract = getContract();
        await contract.submitTransaction('createCampaign', id, title, description, targetAmount.toString());
        
        res.status(201).json({ message: 'Campaign created successfully', id });
    } catch (error) {
        next(error);
    }
});

// Pledge funds
app.post('/api/campaigns/:id/pledge', async (req, res, next) => {
    try {
        const campaignId = req.params.id;
        const validatedData = pledgeSchema.parse(req.body);
        const { amount } = validatedData;
        const pledgeId = `pledge-${Date.now()}`;
        
        if (isMock()) {
            if (!mockCampaigns[campaignId] || mockCampaigns[campaignId].status !== 'ACTIVE') {
                throw new Error('Campaign not active');
            }
            mockCampaigns[campaignId].raisedAmount += amount;
            if (mockCampaigns[campaignId].raisedAmount >= mockCampaigns[campaignId].targetAmount) {
                mockCampaigns[campaignId].status = 'FUNDED';
            }
            return res.status(200).json({ message: 'Pledge submitted successfully', pledgeId });
        }

        const contract = getContract();
        await contract.submitTransaction('pledgeFunds', pledgeId, campaignId, amount.toString());
        
        res.status(200).json({ message: 'Pledge submitted successfully', pledgeId });
    } catch (error) {
        next(error);
    }
});

// Claim funds
app.post('/api/campaigns/:id/claim', async (req, res, next) => {
    try {
        const campaignId = req.params.id;
        
        if (isMock()) {
            if (mockCampaigns[campaignId].status !== 'FUNDED') throw new Error('Not funded or invalid campaign');
            mockCampaigns[campaignId].status = 'CLAIMED';
            return res.status(200).json({ message: 'Funds claimed successfully' });
        }

        const contract = getContract();
        await contract.submitTransaction('claimFunds', campaignId);
        
        res.status(200).json({ message: 'Funds claimed successfully' });
    } catch (error) {
        next(error);
    }
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
    console.error('API Error:', err);
    if (err instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation Error', details: err.errors });
    }
    const message = err.message || 'Internal Server Error';
    res.status(500).json({ error: message });
});

// Only start the server if this file is run directly (not as a serverless function)
if (require.main === module) {
    app.listen(PORT, async () => {
        console.log(`Server is running on port ${PORT}`);
        try {
            if (process.env.CONNECT_FABRIC === 'true') {
                await initGateway();
            } else {
                console.log('Skipping Fabric connection. Running with in-memory Mock Data for UI demonstration.');
            }
        } catch (err) {
            console.error('Failed to initialize gateway:', err);
        }
    });
}

module.exports = app;
