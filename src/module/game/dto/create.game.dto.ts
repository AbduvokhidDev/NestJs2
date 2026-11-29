import { IsString } from "class-validator";

export class createGameDto {
  @IsString()
  name: string
  @IsString()
  photo: string
  @IsString()
  gameLink: string
  @IsString()
  video?: string
}
