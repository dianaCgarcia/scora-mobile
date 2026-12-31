export const endpoints = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    me: '/auth/me',
  },
  collections: {
    base: '/collections',
    byId: (id: string) => `/collections/${id}`,
    members: (id: string) => `/collections/${id}/members`,
    member: (id: string, userId: string) =>
      `/collections/${id}/members/${userId}`,
    detailFields: (id: string) => `/collections/${id}/detail-fields`,
    detailField: (id: string, fieldId: string) =>
      `/collections/${id}/detail-fields/${fieldId}`,
  },
  items: {
    base: '/items',
    byId: (id: string) => `/items/${id}`,
    byCollection: (collectionId: string) => `/items/collection/${collectionId}`,
  },
  evaluations: {
    base: '/evaluations',
    byItem: (itemId: string) => `/evaluations/item/${itemId}`,
  },
  predictions: {
    base: '/predictions',
  },
  uploads: {
    presign: '/uploads/presign',
  },
}
