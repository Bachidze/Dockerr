import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { UsersService } from "./users.service";
import { UsersPaylaod } from "./dto/user.paylaod";
import { CreateUserInput } from "./dto/user.input";
import { UserInputID } from "./dto/user-id.input";

@Resolver()
export class UsersResolver{
    constructor(private usersService:UsersService){}

    @Query(() => [UsersPaylaod],{nullable:true})
    getUsers(){
        return this.usersService.findAll()
    }

    @Query(() => UsersPaylaod,{nullable:true})
    getUserById(@Args("id") {id}:UserInputID){
        console.log(id)
        return this.usersService.findOne(id)
    }

    @Mutation(()=> UsersPaylaod)
    createUser(@Args("createUser") createUser:CreateUserInput){
        return this.usersService.create(createUser)
    }

}