import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()//para decirle a next que este es un schema de base de datos
//los entities son clases que nos permiten definir como se guardarán los datos en la db
export class Pokemon extends Document { //extiende de Documents, añade las funcionalidades repectivas(nombres, métodos, etc)
  //id: string // Mongo me lo da
  @Prop({
    unique: true,
    index: true,
  })
  name: string;
  @Prop({
    unique: true,
    index: true,
  })
  no: number;
}

export const PokemonSchema = SchemaFactory.createForClass( Pokemon );
