import type { Request, Response } from 'express';
import ClientServices from '../services/ClientServices.js'



export const getClients = async (req: Request, res: Response) => {
    try{
        const client = await ClientServices.getAll();
        res.status(200).json(client);
    } catch (err){
        res.status(500).json({ message:"Internal server" })
    }
};

export const getClient = async (req: Request, res: Response) => {
    const id = Number(req.params.id) 
    const client = await ClientServices.getById(id)
    
    res.json(client)
};

export const createClients = async (req: Request, res: Response) => {
    const client = await ClientServices.create(req.body);
    res.json(client); 
};

export const updateClient = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const updated = await ClientServices.update(req.body ,id);
    res.json(updated);
};

export const deleteClient = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await ClientServices.delete(id);

    res.json({ message: "Deleted:<" })
}


export const search = async (req: Request, res: Response) => {
    try {
        const { query } = req.params;

        if (!query || query.trim() === ''){
            return res.status(400).json({ error: "empty query" });
        }
        
        const data = await ClientServices.search(query);
        return res.json(data)

    } catch (err: any) {
            console.error(err);
            return res.status(500).json({ error: err.message ?? "Server error" });         
        }
    };

