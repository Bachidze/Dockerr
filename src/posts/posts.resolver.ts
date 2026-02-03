import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PostsService } from './posts.service';
import { PostsPaylaod } from './dto/posst-paylaod';
import {
  CreatePostInput,
  PostIDInput,
  UpdatePostInput,
} from './dto/create.input';

@Resolver()
export class PostResolver {
  constructor(private postsService: PostsService) {}
  @Query(() => [PostsPaylaod], { nullable: true })
  getAllPosts() {
    return this.postsService.findAll();
  }

  @Query(() => PostsPaylaod)
  getPostById(@Args('id') { id }: PostIDInput) {
    return this.postsService.findOne(id);
  }

  @Mutation(() => PostsPaylaod)
  createPost(@Args('data') data: CreatePostInput) {
    return this.postsService.create(data);
  }

  @Mutation(() => PostsPaylaod)
  updatePost(
    @Args('postId') { id }: PostIDInput,
    @Args('data') data: UpdatePostInput,
  ) {
    return this.postsService.update(id,data)
  }
  
}
