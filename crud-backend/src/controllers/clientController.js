import ClientServices from '../services/ClientServices.js';
export const getClients = async (req, res) => {
    const client = await ClientServices.getAll();
    res.json(client);
};
export const createClients = async (req, res) => {
    const client = await ClientServices.create(req.body);
    res.json(client);
};
//# sourceMappingURL=clientController.js.map