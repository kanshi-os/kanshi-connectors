export class HTTPError extends Error {
  status: number
  constructor(status: number, message?: string) {
    super(message ?? `HTTP Error ${status}`)
    this.status = status
    Object.setPrototypeOf(this, HTTPError.prototype)
  }
}
