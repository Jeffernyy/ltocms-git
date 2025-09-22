import { ApiResponse } from "@/types";
import apiClient from "./api";

export interface Vehicle {
  _id: string;
  make: string;
  vehicleModel: string;
  year: number;
  vin: string;
  color: string;
  mileage: number;
  condition: string;
  purchasePrice: number;
  leasePrice: number;
  status: string;
  features: string[];
  description: string;
  location: string;
  images: string[];
  createdBy: {
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface VehiclesResponse {
  vehicles: Vehicle[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface GetVehiclesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  sort?: string;
}

class VehicleService {
  // Get available vehicles (for clients)
  async getAvailableVehicles(params?: GetVehiclesParams): Promise<ApiResponse<VehiclesResponse>> {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.sort) queryParams.append('sort', params.sort);

    const queryString = queryParams.toString();
    const url = queryString ? `/vehicles/available?${queryString}` : '/vehicles/available';
    
    return apiClient.get<VehiclesResponse>(url);
  }

  // Get all vehicles (for staff)
  async getAllVehicles(params?: GetVehiclesParams): Promise<ApiResponse<VehiclesResponse>> {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.sort) queryParams.append('sort', params.sort);

    const queryString = queryParams.toString();
    const url = queryString ? `/vehicles?${queryString}` : '/vehicles';
    
    return apiClient.get<VehiclesResponse>(url);
  }

  // Get vehicle by ID
  async getVehicleById(id: string): Promise<ApiResponse<{ vehicle: Vehicle }>> {
    return apiClient.get<{ vehicle: Vehicle }>(`/vehicles/${id}`);
  }

  // Create new vehicle (staff only)
  async createVehicle(vehicleData: Partial<Vehicle>): Promise<ApiResponse<{ vehicle: Vehicle }>> {
    return apiClient.post<{ vehicle: Vehicle }>('/vehicles', vehicleData);
  }

  // Update vehicle (staff only)
  async updateVehicle(id: string, vehicleData: Partial<Vehicle>): Promise<ApiResponse<{ vehicle: Vehicle }>> {
    return apiClient.put<{ vehicle: Vehicle }>(`/vehicles/${id}`, vehicleData);
  }

  // Delete vehicle (admin only)
  async deleteVehicle(id: string): Promise<ApiResponse<{}>> {
    return apiClient.delete(`/vehicles/${id}`);
  }

  // Update vehicle status (staff only)
  async updateVehicleStatus(id: string, status: string): Promise<ApiResponse<{ vehicle: Vehicle }>> {
    return apiClient.patch<{ vehicle: Vehicle }>(`/vehicles/${id}/status`, { status });
  }
}

export default new VehicleService();