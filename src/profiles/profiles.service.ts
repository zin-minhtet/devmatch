import { Injectable } from '@nestjs/common';
import { type Profile, profiles } from './dummy/dummy-profiles';
import { CreateProfileDto } from './dto/create-profile.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class ProfilesService {
  findAll() {
    return profiles;
  }

  findOne(id: string): Profile | undefined {
    return profiles.find((p) => p.id === id);
  }

  create(profileDto: CreateProfileDto): Profile {
    const profile: Profile = { id: randomUUID(), ...profileDto };
    profiles.push(profile);
    return profile;
  }
}
