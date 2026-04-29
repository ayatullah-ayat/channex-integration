import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    async register(dto) {
    // hash password, create user, queue welcome email
    }

    async login(dto) {
    // validate user, return access + refresh tokens
    }

    async refresh(dto) {
    // verify refresh token and issue new access token
    }
}
