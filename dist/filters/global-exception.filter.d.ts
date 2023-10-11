import { ArgumentsHost, ExceptionFilter, HttpException } from '@nestjs/common';
export declare class RedirectException extends HttpException {
    constructor(url: string);
}
export declare class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: Error, host: ArgumentsHost): void;
}
