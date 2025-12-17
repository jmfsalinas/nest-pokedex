import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { PokemonModule } from './pokemon.module';
import { isValidObjectId, Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';
import { isMongoId } from 'class-validator';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
  ) {}

  async create(createPokemonDto: CreatePokemonDto) {
    createPokemonDto.name = createPokemonDto.name.toLocaleLowerCase();
    try {
      const pokemon = await this.pokemonModel.create(createPokemonDto);
      return pokemon;
    } catch (error) {this.handleExceptions(error)}
  }

  findAll() {
    return 'all';
  }

  async findOne(term: string) {
    let pokemon: Pokemon | null = null;
    //search for no field
    if (!isNaN(Number(term))) {
      pokemon = await this.pokemonModel.findOne({ no: term });
    }
    //search for mongoId field
    if (isValidObjectId(term)) {
      pokemon = await this.pokemonModel.findById(term);
    }

    //search for name field
    if (!pokemon) {
      pokemon = await this.pokemonModel.findOne({ name: term.toLowerCase() });
    }

    if (!pokemon)
      throw new NotFoundException(
        `Pokemon with id, name or no "${term}" not found`,
      );

    return pokemon;
  }

  async update(term: string, updatePokemonDto: UpdatePokemonDto) {
    if (updatePokemonDto.name)
      updatePokemonDto.name = updatePokemonDto.name?.toLocaleLowerCase();
    const pokemon = await this.findOne(term);
    try {
      await pokemon.updateOne(updatePokemonDto);
    } catch (error) {this.handleExceptions(error)}
    return { ...pokemon.toJSON(), ...updatePokemonDto };
  }

  async remove(id: string) {
    // const pokemon = await this.findOne(id);
    // await pokemon.deleteOne(); 
    // const result ) await this.pokemonModel.findByIdAndDelete( id );
   
    //FUNCTION deleteOne return deeleted obj
    const result = await this.pokemonModel.deleteOne( { _id: id } );
    if(result.deletedCount === 0){
      throw new BadRequestException(`Pokemon with id ${ id } not found`);
    }

    return result;
  }

  handleExceptions(error: any) {
    if (error.code === 11000) {
      throw new BadRequestException(
        `Pokemon exists in db ${JSON.stringify(error.keyValue)}`,
      );
    }
    throw new InternalServerErrorException(
      `Can't update Pokemon - Check server logs`,
    );
  }
}
