const autoBind = require('auto-bind');
const { connect } = require('./db.js');

class Repository {
    constructor(model) {
        this.model = model;
        autoBind(this);
        this.connectDatabase();
    }

    async connectDatabase() {
        try {
            await connect();
        } catch (error) {
            console.error('Database connection error:', error);
        }
    }
    async getAll(query) {
        try {
            return await this.model.find(query)
                .populate('locationId')
                .populate('statusId')
                .populate('priorityId')
                .populate('volunteerId');
        }
        catch (error) {
            console.log(error);
            throw new Error('error')
        }
    }

    async getById(id) {
        try {

            return await this.model.findById(id)
                .populate('locationId')
                .populate('statusId')
                .populate('priorityId')
                .populate('volunteerId');
        }
        catch (error) {
            console.log(error);
            throw new Error('error')
        }
    }
}
module.exports = Repository;