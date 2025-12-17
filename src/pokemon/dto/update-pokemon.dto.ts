import { PartialType } from '@nestjs/mapped-types';
import { CreatePokemonDto } from './create-pokemon.dto';
import { IsMongoId, IsOptional, IsString } from 'class-validator';

export class UpdatePokemonDto extends PartialType(CreatePokemonDto) {
    @IsString()
    @IsMongoId()
    @IsOptional()
    readonly id: string;

}
