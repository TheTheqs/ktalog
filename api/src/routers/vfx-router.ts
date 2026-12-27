import { Router } from 'express';
import { container } from '../interfaces/i-container.js';
import { VFXValidationError, VFXAlreadyExistsError, VFXNotFoundError, VFXInUseError } from '../modules/vfx/vfx-errors.js';
import { createVFX, getAllVFX, getVFXById, getUnusedVFX, getVFXByName, getNextVFXWithoutSFX, updateVFX, deleteVFX  } from '../modules/vfx/vfx-module.js';
import type { CreateVFXDTO, UpdateVFXDTO } from '../modules/vfx/vfx-dtos.js';

export const vfxRouter: Router = Router();

// CREATE VFX
vfxRouter.post('/', async (req, res) => {
    try {
        const dto: CreateVFXDTO = req.body;
        const vfx = await createVFX(container.vfxRepository, dto);
        res.status(201).json(vfx);
    }
    catch (error) {

        if(error instanceof VFXValidationError){

            res.status(400).json({ error: error.message });
        }
        else if(error instanceof VFXAlreadyExistsError) {
            res.status(409).json({ error: error.message });
        }
        else {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});

// GET VFX
vfxRouter.get('/', async (req, res) => {
    try{
        const vfxList = await getAllVFX(container.vfxRepository);
        res.status(200).json(vfxList);
    }
    catch (error){
        res.status(500).json({ error: 'Internal server error' });
    }
});

vfxRouter.get('/unused', async (req, res) => {
    try{
        const vfx = await getUnusedVFX(container.vfxRepository);
        res.status(200).json(vfx);
    }
    catch (error){
        if(error instanceof VFXNotFoundError){
            res.status(404).json({ error: error.message });
        }
        else{
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});

vfxRouter.get('/search/:name', async (req, res) => {
    try {
        const name = req.params.name;
        const vfxList = await getVFXByName(container.vfxRepository, name);
        res.status(200).json(vfxList);
    }
    catch (error){
        if(error instanceof VFXNotFoundError){
            res.status(404).json({ error: error.message });
        }
        else{
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});

vfxRouter.get('/without-sfx', async (req, res) =>{
    try {
        const vfx = await getNextVFXWithoutSFX(container.vfxRepository);
        res.status(200).json(vfx);
    }
    catch (error){
        if(error instanceof VFXNotFoundError){
            res.status(404).json({ error: error.message });
        }
        else{
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});

vfxRouter.get('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const vfx = await getVFXById(container.vfxRepository, id);
        res.status(200).json(vfx);
    }
    catch (error){
        if(error instanceof VFXNotFoundError){
            res.status(404).json({ error: error.message });
        }
        else{
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});

// UDATE VFX
vfxRouter.put('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const dto: UpdateVFXDTO = req.body;
        const updatedVFX = await updateVFX(container.vfxRepository, id, dto);
        res.status(200).json(updatedVFX);
    }
    catch (error){
        if(error instanceof VFXNotFoundError){
            res.status(404).json({ error: error.message });
        }
        else if(error instanceof VFXValidationError){
            res.status(400).json({ error: error.message });
        }
        else if(error instanceof VFXAlreadyExistsError){
            res.status(409).json({ error: error.message });
        }
        else{
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});

// DELETE VFX
vfxRouter.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await deleteVFX(container.vfxRepository, id);
        res.status(200).json({ deleted });
    }
    catch (error) {
        if(error instanceof VFXNotFoundError){
            res.status(404).json({ error: error.message });
        }
        else if(error instanceof VFXInUseError){
            res.status(400).json({ error: error.message });
        }
        else{
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});