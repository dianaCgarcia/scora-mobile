import { FileSystemUploadType, uploadAsync } from 'expo-file-system/legacy'

/** Sube el archivo binario con un PUT y devuelve el status HTTP. */
export async function putFile(
  url: string,
  fileUri: string,
  contentType: string,
): Promise<number> {
  const { status } = await uploadAsync(url, fileUri, {
    httpMethod: 'PUT',
    uploadType: FileSystemUploadType.BINARY_CONTENT,
    headers: { 'Content-Type': contentType },
  })

  return status
}
