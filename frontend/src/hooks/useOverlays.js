import { useState, useEffect, useCallback } from 'react';
import { overlayApi } from '../services/api';

export function useOverlays() {
  const [overlays, setOverlays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOverlay, setSelectedOverlay] = useState(null);

  // Fetch all overlays
  const fetchOverlays = useCallback(async () => {
    try {
      setLoading(true);
      const response = await overlayApi.getAll();
      if (response.success) {
        setOverlays(response.data);
      } else {
        setError(response.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create overlay
  const createOverlay = useCallback(async (overlayData) => {
    try {
      const response = await overlayApi.create(overlayData);
      if (response.success) {
        setOverlays((prev) => [...prev, response.data]);
        return response.data;
      } else {
        throw new Error(response.error);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Update overlay
  const updateOverlay = useCallback(async (id, overlayData) => {
    try {
      const response = await overlayApi.update(id, overlayData);
      if (response.success) {
        setOverlays((prev) =>
          prev.map((o) => (o.id === id ? response.data : o))
        );
        if (selectedOverlay?.id === id) {
          setSelectedOverlay(response.data);
        }
        return response.data;
      } else {
        throw new Error(response.error);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [selectedOverlay]);

  // Delete overlay
  const deleteOverlay = useCallback(async (id) => {
    try {
      const response = await overlayApi.delete(id);
      if (response.success) {
        setOverlays((prev) => prev.filter((o) => o.id !== id));
        if (selectedOverlay?.id === id) {
          setSelectedOverlay(null);
        }
        return true;
      } else {
        throw new Error(response.error);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [selectedOverlay]);

  // Update overlay position (optimistic update)
  const updatePosition = useCallback(async (id, position) => {
    // Optimistic update
    setOverlays((prev) =>
      prev.map((o) => (o.id === id ? { ...o, position } : o))
    );
    
    try {
      await overlayApi.update(id, { position });
    } catch (err) {
      // Revert on error
      fetchOverlays();
      setError(err.message);
    }
  }, [fetchOverlays]);

  // Update overlay size (optimistic update)
  const updateSize = useCallback(async (id, size) => {
    // Optimistic update
    setOverlays((prev) =>
      prev.map((o) => (o.id === id ? { ...o, size } : o))
    );
    
    try {
      await overlayApi.update(id, { size });
    } catch (err) {
      // Revert on error
      fetchOverlays();
      setError(err.message);
    }
  }, [fetchOverlays]);

  // Load overlays on mount
  useEffect(() => {
    fetchOverlays();
  }, [fetchOverlays]);

  return {
    overlays,
    loading,
    error,
    selectedOverlay,
    setSelectedOverlay,
    createOverlay,
    updateOverlay,
    deleteOverlay,
    updatePosition,
    updateSize,
    refreshOverlays: fetchOverlays,
  };
}

export default useOverlays;
