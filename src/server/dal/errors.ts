import 'server-only';

export type ActionFieldError = {
  field: string;
  code: string;
  message: string;
};

export class BackendActionError extends Error {
  readonly code: string;
  readonly publicMessage: string;
  readonly fields?: ActionFieldError[];

  constructor(
    code: string,
    publicMessage: string,
    fields?: ActionFieldError[],
  ) {
    super(code);
    this.code = code;
    this.publicMessage = publicMessage;
    this.fields = fields;
  }
}
