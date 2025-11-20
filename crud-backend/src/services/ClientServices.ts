import prisma from '../db.js';


const ClientService = {
    getAll: () => prisma.client.findMany(),
    getById: (id: number) => prisma.client.findUnique({ where : {id} }),
    create: (data: any) => prisma.client.create({ data }),
    update: (data: any, id: number) => prisma.client.update({ where: {id}, data }),
    delete: (id: number) => prisma.client.delete({ where: {id} }),
    search: (query: string) => 
        prisma.client.findMany({ 
            where:{  
                OR: [
                    { name: { contains: query, mode: "insensitive" } },
                    { email: { contains: query, mode: "insensitive" } },
                    { job: { contains: query, mode: "insensitive" } },
                    { status: { contains: query, mode: "insensitive" } },
                ],                                
            },
        }),
};



export default ClientService;


