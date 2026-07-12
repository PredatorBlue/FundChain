import { Context, Contract, Info, Returns, Transaction } from 'fabric-contract-api';
import { Campaign, Pledge } from './models';

@Info({title: 'CampaignContract', description: 'Smart contract for crowdfunding campaigns'})
export class CampaignContract extends Contract {

    @Transaction(false)
    @Returns('boolean')
    public async campaignExists(ctx: Context, id: string): Promise<boolean> {
        const campaignJSON = await ctx.stub.getState(`CAMPAIGN_${id}`);
        return campaignJSON && campaignJSON.length > 0;
    }

    @Transaction()
    public async createCampaign(ctx: Context, id: string, title: string, description: string, targetAmountStr: string): Promise<void> {
        const exists = await this.campaignExists(ctx, id);
        if (exists) {
            throw new Error(`The campaign ${id} already exists`);
        }

        const targetAmount = Number(targetAmountStr);
        if (!Number.isInteger(targetAmount) || targetAmount <= 0) {
            throw new Error(`Invalid target amount (must be an integer > 0): ${targetAmountStr}`);
        }

        const creator = ctx.clientIdentity.getID();
        const campaign = new Campaign(id, title, description, targetAmount, creator);
        
        await ctx.stub.putState(`CAMPAIGN_${id}`, Buffer.from(JSON.stringify(campaign)));
        ctx.stub.setEvent('CampaignCreated', Buffer.from(JSON.stringify(campaign)));
    }

    @Transaction(false)
    public async getCampaign(ctx: Context, id: string): Promise<string> {
        const campaignJSON = await ctx.stub.getState(`CAMPAIGN_${id}`);
        if (!campaignJSON || campaignJSON.length === 0) {
            throw new Error(`The campaign ${id} does not exist`);
        }
        return Buffer.from(campaignJSON).toString('utf8');
    }

    @Transaction()
    public async pledgeFunds(ctx: Context, pledgeId: string, campaignId: string, amountStr: string): Promise<void> {
        const campaignString = await this.getCampaign(ctx, campaignId);
        const campaign: Campaign = JSON.parse(campaignString);

        if (campaign.status !== 'ACTIVE') {
            throw new Error(`Cannot pledge to campaign ${campaignId} because it is not active. Status: ${campaign.status}`);
        }

        const amount = Number(amountStr);
        if (!Number.isInteger(amount) || amount <= 0) {
            throw new Error(`Invalid pledge amount (must be an integer > 0): ${amountStr}`);
        }

        const backer = ctx.clientIdentity.getID();
        const pledge = new Pledge(pledgeId, campaignId, backer, amount);

        campaign.raisedAmount += amount;
        if (campaign.raisedAmount >= campaign.targetAmount) {
            campaign.status = 'FUNDED';
        }

        await ctx.stub.putState(`PLEDGE_${pledgeId}`, Buffer.from(JSON.stringify(pledge)));
        await ctx.stub.putState(`CAMPAIGN_${campaignId}`, Buffer.from(JSON.stringify(campaign)));
        ctx.stub.setEvent('PledgeMade', Buffer.from(JSON.stringify(pledge)));
    }

    @Transaction()
    public async claimFunds(ctx: Context, campaignId: string): Promise<void> {
        const campaignString = await this.getCampaign(ctx, campaignId);
        const campaign: Campaign = JSON.parse(campaignString);

        if (campaign.status !== 'FUNDED') {
            throw new Error(`Cannot claim funds for campaign ${campaignId} unless it is FUNDED.`);
        }

        campaign.status = 'CLAIMED';
        
        await ctx.stub.putState(`CAMPAIGN_${campaignId}`, Buffer.from(JSON.stringify(campaign)));
    }

    @Transaction(false)
    public async getAllCampaigns(ctx: Context, pageSizeStr: string, bookmark: string): Promise<string> {
        let pageSize = parseInt(pageSizeStr, 10);
        if (isNaN(pageSize) || pageSize <= 0) {
            pageSize = 10;
        }
        
        const allResults = [];
        const { iterator, metadata } = await ctx.stub.getStateByRangeWithPagination('CAMPAIGN_', 'CAMPAIGN_\u007f', pageSize, bookmark || '');
        
        let result = await iterator.next();
        while (!result.done) {
            const strValue = Buffer.from(result.value.value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                record = strValue;
            }
            allResults.push(record);
            result = await iterator.next();
        }
        
        return JSON.stringify({
            results: allResults,
            bookmark: metadata.bookmark,
            count: metadata.fetchedRecordsCount
        });
    }
}
