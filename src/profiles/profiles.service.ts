import { Injectable } from '@nestjs/common';
import { profiles } from './dummy/dummy-profiles';

@Injectable()
export class ProfilesService {
  findAll() {
    return profiles;
  }
}
