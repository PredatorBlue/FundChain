import { Object, Property } from 'fabric-contract-api';

@Object()
export class Campaign {
    @Property()
    public id: string;

    @Property()
    public title: string;

    @Property()
    public description: string;

    @Property()
    public targetAmount: number;

    @Property()
    public raisedAmount: number;

    @Property()
    public creator: string;

    @Property()
    public status: string; // 'ACTIVE', 'FUNDED', 'FAILED', 'CLAIMED'

    constructor(id: string, title: string, description: string, targetAmount: number, creator: string) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.targetAmount = targetAmount;
        this.raisedAmount = 0;
        this.creator = creator;
        this.status = 'ACTIVE';
    }
}

@Object()
export class Pledge {
    @Property()
    public pledgeId: string;

    @Property()
    public campaignId: string;

    @Property()
    public backer: string;

    @Property()
    public amount: number;

    constructor(pledgeId: string, campaignId: string, backer: string, amount: number) {
        this.pledgeId = pledgeId;
        this.campaignId = campaignId;
        this.backer = backer;
        this.amount = amount;
    }
}
