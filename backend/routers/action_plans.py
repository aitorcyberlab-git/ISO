import json
import logging
from typing import List, Optional

from datetime import datetime, date

from fastapi import APIRouter, Body, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.action_plans import Action_plansService
from dependencies.auth import get_current_user
from schemas.auth import UserResponse

# Set up logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/entities/action_plans", tags=["action_plans"])


# ---------- Pydantic Schemas ----------
class Action_plansData(BaseModel):
    """Entity data schema (for create/update)"""
    audit_item_id: str
    section_name: str = None
    control_text: str
    audit_status: str = None
    action_description: str
    priority: str
    responsible: str = None
    deadline: str = None
    status: str
    notes: str = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class Action_plansUpdateData(BaseModel):
    """Update entity data (partial updates allowed)"""
    audit_item_id: Optional[str] = None
    section_name: Optional[str] = None
    control_text: Optional[str] = None
    audit_status: Optional[str] = None
    action_description: Optional[str] = None
    priority: Optional[str] = None
    responsible: Optional[str] = None
    deadline: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class Action_plansResponse(BaseModel):
    """Entity response schema"""
    id: int
    user_id: str
    audit_item_id: str
    section_name: Optional[str] = None
    control_text: str
    audit_status: Optional[str] = None
    action_description: str
    priority: str
    responsible: Optional[str] = None
    deadline: Optional[str] = None
    status: str
    notes: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Action_plansListResponse(BaseModel):
    """List response schema"""
    items: List[Action_plansResponse]
    total: int
    skip: int
    limit: int


class Action_plansBatchCreateRequest(BaseModel):
    """Batch create request"""
    items: List[Action_plansData]


class Action_plansBatchUpdateItem(BaseModel):
    """Batch update item"""
    id: int
    updates: Action_plansUpdateData


class Action_plansBatchUpdateRequest(BaseModel):
    """Batch update request"""
    items: List[Action_plansBatchUpdateItem]


class Action_plansBatchDeleteRequest(BaseModel):
    """Batch delete request"""
    ids: List[int]


# ---------- Routes ----------
@router.get("", response_model=Action_plansListResponse)
async def query_action_planss(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Query action_planss with filtering, sorting, and pagination (user can only see their own records)"""
    logger.debug(f"Querying action_planss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")
    
    service = Action_plansService(db)
    try:
        # Parse query JSON if provided
        query_dict = None
        if query:
            try:
                query_dict = json.loads(query)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Invalid query JSON format")
        
        result = await service.get_list(
            skip=skip, 
            limit=limit,
            query_dict=query_dict,
            sort=sort,
            user_id=str(current_user.id),
        )
        logger.debug(f"Found {result['total']} action_planss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying action_planss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/all", response_model=Action_plansListResponse)
async def query_action_planss_all(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    # Query action_planss with filtering, sorting, and pagination without user limitation
    logger.debug(f"Querying action_planss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")

    service = Action_plansService(db)
    try:
        # Parse query JSON if provided
        query_dict = None
        if query:
            try:
                query_dict = json.loads(query)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Invalid query JSON format")

        result = await service.get_list(
            skip=skip,
            limit=limit,
            query_dict=query_dict,
            sort=sort
        )
        logger.debug(f"Found {result['total']} action_planss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying action_planss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/{id}", response_model=Action_plansResponse)
async def get_action_plans(
    id: int,
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get a single action_plans by ID (user can only see their own records)"""
    logger.debug(f"Fetching action_plans with id: {id}, fields={fields}")
    
    service = Action_plansService(db)
    try:
        result = await service.get_by_id(id, user_id=str(current_user.id))
        if not result:
            logger.warning(f"Action_plans with id {id} not found")
            raise HTTPException(status_code=404, detail="Action_plans not found")
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching action_plans {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("", response_model=Action_plansResponse, status_code=201)
async def create_action_plans(
    data: Action_plansData,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new action_plans"""
    logger.debug(f"Creating new action_plans with data: {data}")
    
    service = Action_plansService(db)
    try:
        result = await service.create(data.model_dump(), user_id=str(current_user.id))
        if not result:
            raise HTTPException(status_code=400, detail="Failed to create action_plans")
        
        logger.info(f"Action_plans created successfully with id: {result.id}")
        return result
    except ValueError as e:
        logger.error(f"Validation error creating action_plans: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error creating action_plans: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("/batch", response_model=List[Action_plansResponse], status_code=201)
async def create_action_planss_batch(
    request: Action_plansBatchCreateRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create multiple action_planss in a single request"""
    logger.debug(f"Batch creating {len(request.items)} action_planss")
    
    service = Action_plansService(db)
    results = []
    
    try:
        for item_data in request.items:
            result = await service.create(item_data.model_dump(), user_id=str(current_user.id))
            if result:
                results.append(result)
        
        logger.info(f"Batch created {len(results)} action_planss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch create: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch create failed: {str(e)}")


@router.put("/batch", response_model=List[Action_plansResponse])
async def update_action_planss_batch(
    request: Action_plansBatchUpdateRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update multiple action_planss in a single request (requires ownership)"""
    logger.debug(f"Batch updating {len(request.items)} action_planss")
    
    service = Action_plansService(db)
    results = []
    
    try:
        for item in request.items:
            # Only include non-None values for partial updates
            update_dict = {k: v for k, v in item.updates.model_dump().items() if v is not None}
            result = await service.update(item.id, update_dict, user_id=str(current_user.id))
            if result:
                results.append(result)
        
        logger.info(f"Batch updated {len(results)} action_planss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch update: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch update failed: {str(e)}")


@router.put("/{id}", response_model=Action_plansResponse)
async def update_action_plans(
    id: int,
    data: Action_plansUpdateData,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update an existing action_plans (requires ownership)"""
    logger.debug(f"Updating action_plans {id} with data: {data}")

    service = Action_plansService(db)
    try:
        # Only include non-None values for partial updates
        update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
        result = await service.update(id, update_dict, user_id=str(current_user.id))
        if not result:
            logger.warning(f"Action_plans with id {id} not found for update")
            raise HTTPException(status_code=404, detail="Action_plans not found")
        
        logger.info(f"Action_plans {id} updated successfully")
        return result
    except HTTPException:
        raise
    except ValueError as e:
        logger.error(f"Validation error updating action_plans {id}: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating action_plans {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.delete("/batch")
async def delete_action_planss_batch(
    request: Action_plansBatchDeleteRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete multiple action_planss by their IDs (requires ownership)"""
    logger.debug(f"Batch deleting {len(request.ids)} action_planss")
    
    service = Action_plansService(db)
    deleted_count = 0
    
    try:
        for item_id in request.ids:
            success = await service.delete(item_id, user_id=str(current_user.id))
            if success:
                deleted_count += 1
        
        logger.info(f"Batch deleted {deleted_count} action_planss successfully")
        return {"message": f"Successfully deleted {deleted_count} action_planss", "deleted_count": deleted_count}
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch delete: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch delete failed: {str(e)}")


@router.delete("/{id}")
async def delete_action_plans(
    id: int,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a single action_plans by ID (requires ownership)"""
    logger.debug(f"Deleting action_plans with id: {id}")
    
    service = Action_plansService(db)
    try:
        success = await service.delete(id, user_id=str(current_user.id))
        if not success:
            logger.warning(f"Action_plans with id {id} not found for deletion")
            raise HTTPException(status_code=404, detail="Action_plans not found")
        
        logger.info(f"Action_plans {id} deleted successfully")
        return {"message": "Action_plans deleted successfully", "id": id}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting action_plans {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")