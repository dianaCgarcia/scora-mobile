export async function putFile(
  url: string,
  fileUri: string,
  contentType: string,
): Promise<number> {
  const file = await fetch(fileUri)
  const { status } = await fetch(url, {
    method: 'PUT',
    body: await file.blob(),
    headers: { 'Content-Type': contentType },
  })

  return status
}
