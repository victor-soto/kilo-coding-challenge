export type Pagination = {
  page: number
  limit: number
  offset: number
  total_pages: number
  total_records: number
  has_next: boolean
  has_previous: boolean
  next_page: string
  previous_page: string
}
