// src/services/BhoonidiService.ts
import { useState, useMemo } from 'react';

export interface BhoonidiLayer {
  id: string;
  name: string;
  type: 'optical' | 'radar' | 'hyperspectral' | 'dem';
  satellite: string;
  resolution: string;
  bands: string[];
  coverage: {
    bbox: [number, number, number, number]; // [minLng, minLat, maxLng, maxLat]
    geometry?: any;
  };
  acquisition_date: string;
  cloud_coverage?: number;
}

export interface SearchParams {
  bbox?: [number, number, number, number];
  startDate?: string;
  endDate?: string;
  satellite?: string;
  cloudCoverage?: number;
  resolution?: string;
}

class BhoonidiService {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.baseUrl = import.meta.env.VITE_OPENAI_API_KEY || 'https://bhoonidhi.nrsc.gov.in/api/v1';
  }

  // Search for available satellite imagery
  async searchLayers(params: SearchParams): Promise<BhoonidiLayer[]> {
    // If no API key, return mock data for demo
    if (!this.apiKey) {
      return this.getMockData(params);
    }

    try {
      const queryParams = new URLSearchParams({
        ...(params.bbox && { bbox: params.bbox.join(',') }),
        ...(params.startDate && { start_date: params.startDate }),
        ...(params.endDate && { end_date: params.endDate }),
        ...(params.satellite && { satellite: params.satellite }),
        ...(params.cloudCoverage && { cloud_coverage: params.cloudCoverage.toString() }),
        ...(params.resolution && { resolution: params.resolution })
      });

      const response = await fetch(`${this.baseUrl}/search?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      return data.results?.map((item: any) => ({
        id: item.scene_id || item.id,
        name: `${item.satellite} - ${item.acquisition_date}`,
        type: this.getSatelliteType(item.satellite),
        satellite: item.satellite,
        resolution: item.resolution || 'Unknown',
        bands: item.available_bands || [],
        coverage: {
          bbox: item.bbox || params.bbox || [0, 0, 1, 1],
          geometry: item.geometry
        },
        acquisition_date: item.acquisition_date,
        cloud_coverage: item.cloud_coverage
      })) || [];
    } catch (error) {
      console.error('Error searching Bhoonidhi layers:', error);
      // Fallback to mock data if API fails
      return this.getMockData(params);
    }
  }

  // Get preview/thumbnail of satellite imagery
  async getPreview(sceneId: string, bbox?: [number, number, number, number]): Promise<string | null> {
    if (!this.apiKey) {
      // Return a placeholder image for demo
      return this.generateMockPreview(sceneId);
    }

    try {
      const queryParams = new URLSearchParams({
        ...(bbox && { bbox: bbox.join(',') }),
        format: 'png',
        width: '512',
        height: '512'
      });

      const response = await fetch(`${this.baseUrl}/preview/${sceneId}?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } catch (error) {
      console.error('Error getting preview:', error);
      return this.generateMockPreview(sceneId);
    }
  }

  // Download satellite data
  async downloadLayer(sceneId: string, bbox?: [number, number, number, number]): Promise<string | null> {
    if (!this.apiKey) {
      // Return mock download URL
      return `https://example.com/download/${sceneId}.zip`;
    }

    try {
      const response = await fetch(`${this.baseUrl}/download`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          scene_id: sceneId,
          bbox: bbox,
          format: 'geotiff',
          bands: ['red', 'green', 'blue', 'nir']
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.download_url;
    } catch (error) {
      console.error('Error downloading layer:', error);
      return null;
    }
  }

  // Get administrative boundaries from Survey of India
  async getAdminBoundaries(level: 'state' | 'district' | 'block', name?: string): Promise<any> {
    try {
      const queryParams = new URLSearchParams({
        level,
        ...(name && { name })
      });

      const response = await fetch(`${this.baseUrl}/admin-boundaries?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting admin boundaries:', error);
      throw error;
    }
  }

  // Get land use/land cover data
  async getLandUseLandCover(bbox: [number, number, number, number], year?: number): Promise<any> {
    try {
      const queryParams = new URLSearchParams({
        bbox: bbox.join(','),
        year: (year || 2021).toString()
      });

      const response = await fetch(`${this.baseUrl}/lulc?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting LULC data:', error);
      throw error;
    }
  }

  // Get DEM data from Cartosat/SRTM
  async getDEMData(bbox: [number, number, number, number], source: 'cartosat' | 'srtm' = 'srtm'): Promise<any> {
    try {
      const queryParams = new URLSearchParams({
        bbox: bbox.join(','),
        source,
        resolution: source === 'cartosat' ? '2.5m' : '30m'
      });

      const response = await fetch(`${this.baseUrl}/dem?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting DEM data:', error);
      throw error;
    }
  }

  private getSatelliteType(satellite: string): 'optical' | 'radar' | 'hyperspectral' | 'dem' {
    const satelliteLower = satellite.toLowerCase();
    if (satelliteLower.includes('resourcesat') || satelliteLower.includes('cartosat')) {
      return 'optical';
    } else if (satelliteLower.includes('risat')) {
      return 'radar';
    } else if (satelliteLower.includes('hyperspectral')) {
      return 'hyperspectral';
    } else if (satelliteLower.includes('dem')) {
      return 'dem';
    }
    return 'optical';
  }

  private getMockData(params: SearchParams): BhoonidiLayer[] {
    // Mock data for demo purposes when no API key is available
    const mockLayers: BhoonidiLayer[] = [
      {
        id: 'mock-resourcesat-001',
        name: 'Resourcesat-2A - 2024-01-15',
        type: 'optical',
        satellite: 'Resourcesat-2A',
        resolution: '5.8m',
        bands: ['red', 'green', 'blue', 'nir'],
        coverage: {
          bbox: params.bbox || [77.0, 20.0, 78.0, 21.0]
        },
        acquisition_date: '2024-01-15',
        cloud_coverage: 5
      },
      {
        id: 'mock-cartosat-001',
        name: 'Cartosat-2S - 2024-01-20',
        type: 'optical',
        satellite: 'Cartosat-2S',
        resolution: '0.65m',
        bands: ['panchromatic'],
        coverage: {
          bbox: params.bbox || [77.0, 20.0, 78.0, 21.0]
        },
        acquisition_date: '2024-01-20',
        cloud_coverage: 2
      },
      {
        id: 'mock-risat-001',
        name: 'RISAT-1 - 2024-01-10',
        type: 'radar',
        satellite: 'RISAT-1',
        resolution: '3m',
        bands: ['c-band'],
        coverage: {
          bbox: params.bbox || [77.0, 20.0, 78.0, 21.0]
        },
        acquisition_date: '2024-01-10'
      }
    ];

    // Filter by satellite if specified
    if (params.satellite) {
      return mockLayers.filter(layer => 
        layer.satellite.toLowerCase().includes(params.satellite!.toLowerCase())
      );
    }

    return mockLayers;
  }

  private generateMockPreview(sceneId: string): string {
    // Generate a simple colored rectangle as a placeholder
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      // Create a gradient based on scene ID
      const hash = sceneId.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
      }, 0);
      
      const hue = Math.abs(hash) % 360;
      ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;
      ctx.fillRect(0, 0, 512, 512);
      
      // Add some texture
      ctx.fillStyle = `hsl(${hue}, 50%, 30%)`;
      for (let i = 0; i < 100; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const size = Math.random() * 20;
        ctx.fillRect(x, y, size, size);
      }
      
      // Add text
      ctx.fillStyle = 'white';
      ctx.font = '16px Arial';
      ctx.fillText('Preview: ' + sceneId, 20, 30);
    }
    
    return canvas.toDataURL();
  }
}

// React Hook for Bhoonidhi Integration
export const useBhoonidhi = (apiKey: string) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [layers, setLayers] = useState<BhoonidiLayer[]>([]);

  const service = useMemo(() => new BhoonidiService(apiKey), [apiKey]);

  const searchLayers = async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    try {
      const results = await service.searchLayers(params);
      setLayers(results);
      return results;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const downloadLayer = async (sceneId: string, bbox?: [number, number, number, number]) => {
    setLoading(true);
    setError(null);
    try {
      const downloadUrl = await service.downloadLayer(sceneId, bbox);
      return downloadUrl;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Download failed';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getPreview = async (sceneId: string, bbox?: [number, number, number, number]) => {
    try {
      return await service.getPreview(sceneId, bbox);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Preview failed';
      setError(errorMessage);
      return null;
    }
  };

  const getAdminBoundaries = async (level: 'state' | 'district' | 'block', name?: string) => {
    setLoading(true);
    setError(null);
    try {
      return await service.getAdminBoundaries(level, name);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get boundaries';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getLandUseLandCover = async (bbox: [number, number, number, number], year?: number) => {
    setLoading(true);
    setError(null);
    try {
      return await service.getLandUseLandCover(bbox, year);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get LULC data';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getDEMData = async (bbox: [number, number, number, number], source: 'cartosat' | 'srtm' = 'srtm') => {
    setLoading(true);
    setError(null);
    try {
      return await service.getDEMData(bbox, source);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get DEM data';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    service,
    loading,
    error,
    layers,
    searchLayers,
    downloadLayer,
    getPreview,
    getAdminBoundaries,
    getLandUseLandCover,
    getDEMData
  };
};

export default BhoonidiService;