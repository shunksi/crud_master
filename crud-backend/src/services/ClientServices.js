import prisma from '../db.js';
const ClientService = {
    getAll: () => prisma.client.findMany(),
    getById: (id) => prisma.client.findUnique({ where: { id } }),
    create: (data) => prisma.client.create({ data }),
    update: (data, id) => prisma.client.update({ where: { id }, data }),
    delete: (id) => prisma.client.delete({ where: { id } }),
};
export default ClientService;
//# sourceMappingURL=ClientServices.js.map