

import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class PostsPaylaod{
    @Field()
    _id:string

    @Field()
    title:string

    @Field()
    content:string
}