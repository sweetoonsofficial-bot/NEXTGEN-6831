import { v4 as uuidv4 } from 'uuid';

export interface IngestedMedia {
  id: string;
  handle: FileSystemFileHandle;
  name: string;
  size: number;
  type: string;
  previewUrl: string;
}

export async function ingestMediaToOPFS(file: File): Promise<IngestedMedia> {
  try {
    const root = await navigator.storage.getDirectory();
    const mediaDir = await root.getDirectoryHandle('nextgen-media', { create: true });
    
    const id = uuidv4();
    const extension = file.name.split('.').pop();
    const fileName = `${id}.${extension}`;
    
    const fileHandle = await mediaDir.getFileHandle(fileName, { create: true });
    const writable = await fileHandle.createWritable();
    
    const stream = file.stream();
    await stream.pipeTo(writable);
    
    // Create a preview URL for immediate playback
    const previewUrl = URL.createObjectURL(file);
    
    return {
      id,
      handle: fileHandle,
      name: file.name,
      size: file.size,
      type: file.type,
      previewUrl
    };
  } catch (error) {
    console.error('OPFS Ingestion Error:', error);
    throw error;
  }
}
