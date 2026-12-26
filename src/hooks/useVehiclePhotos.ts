import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'vst_motors_original_photos_v1';

export type PhotoMap = Record<string, string>;

function compressImageToDataUrl(file: File, maxWidth = 1000, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.round(img.width * scale);
        const targetHeight = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function useVehiclePhotos() {
  const [photos, setPhotos] = useState<PhotoMap>({});
  const [error, setError] = useState<string>('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PhotoMap;
        if (parsed && typeof parsed === 'object') {
          setPhotos(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = useCallback((next: PhotoMap) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setError('');
      return true;
    } catch {
      setError('Browser storage is full. Please remove an older photo or upload a smaller image.');
      return false;
    }
  }, []);

  const uploadPhoto = useCallback(
    async (slotId: string, file: File): Promise<boolean> => {
      if (!file.type.startsWith('image/')) {
        setError('Please choose a JPG, PNG, or WebP image file.');
        return false;
      }
      try {
        const maxWidth = slotId === 'hero' ? 1400 : 960;
        const dataUrl = await compressImageToDataUrl(file, maxWidth, 0.8);
        setPhotos((prev) => {
          const next = { ...prev, [slotId]: dataUrl };
          persist(next);
          return next;
        });
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to process image.');
        return false;
      }
    },
    [persist]
  );

  const removePhoto = useCallback(
    (slotId: string) => {
      setPhotos((prev) => {
        const next = { ...prev };
        delete next[slotId];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const clearAllPhotos = useCallback(() => {
    setPhotos({});
    try {
      localStorage.removeItem(STORAGE_KEY);
      setError('');
    } catch {
      // Ignore
    }
  }, []);

  const clearError = useCallback(() => setError(''), []);

  return {
    photos,
    error,
    clearError,
    uploadPhoto,
    removePhoto,
    clearAllPhotos,
    uploadedCount: Object.keys(photos).length,
  };
}
