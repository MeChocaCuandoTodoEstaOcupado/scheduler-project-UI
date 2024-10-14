export interface Hateoas<I> {
  _embedded?: embededHateoas<I> | undefined
  _links?: any
  page?: HateoasPage | undefined
}

export interface HateoasPage {
  size: number,
  totalElements: number,
  totalPages: number,
  number: number
}

export interface embededHateoas<I> {
  [s: string]: I[]
}
