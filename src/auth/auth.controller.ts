import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from '../common/decorators/public.decorator';
import { REFRESH_TOKEN_COOKIE } from '../common/constants/auth.constants';

type RequestWithCookies = Omit<Request, 'cookies'> & {
  cookies: Record<string, string | undefined>;
};

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Public()
  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.validateUser(loginDto);
    const result = await this.authService.login(user);

    response.cookie(
      REFRESH_TOKEN_COOKIE,
      result.refreshToken,
      this.getCookieOptions(),
    );
    return result;
  }

  @Public()
  @Post('refresh')
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const typedRequest = request as RequestWithCookies;
    const refreshToken = typedRequest.cookies[REFRESH_TOKEN_COOKIE];
    const result = await this.authService.refresh(refreshToken);

    response.cookie(
      REFRESH_TOKEN_COOKIE,
      result.refreshToken,
      this.getCookieOptions(),
    );
    return result;
  }

  private getCookieOptions() {
    const isProduction = process.env.NODE_ENV === 'production';

    return {
      httpOnly: true,
      sameSite: 'lax' as const,
      secure: isProduction,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    };
  }
}
