import { ClientProxy } from '@nestjs/microservices';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly usersClient;
    constructor(usersClient: ClientProxy);
    login(loginDto: LoginDto): Promise<import("rxjs").Observable<any>>;
    register(registerDto: RegisterDto): Promise<import("rxjs").Observable<any>>;
}
