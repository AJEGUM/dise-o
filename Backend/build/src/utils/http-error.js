/** Error con código HTTP y mensaje pensado para mostrarse a la persona. */
export class HttpError extends Error {
  constructor(status, message, field = undefined) {
    super(message);
    this.status = status;
    this.field = field;
  }
}
