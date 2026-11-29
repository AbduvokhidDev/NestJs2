import { IsOptional, IsString } from "class-validator";

export class updategameDto {
  @IsString()
  @IsOptional()
  photo?: string;
  @IsString()
  name?: string;
  @IsOptional()
  @IsString()
  gameLink?: string
}
