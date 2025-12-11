import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Brian May',
      description: "Queen's guitarist",
    },
    {
      id: randomUUID(),
      name: 'John Lennon',
      description: "Beatles' guitarist",
    },
    {
      id: randomUUID(),
      name: 'Paul McCartney',
      description: "Beatles' bassist",
    },
    {
      id: randomUUID(),
      name: 'George Harrison',
      description: "Beatles' guitarist",
    },
  ];

  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    const matchingProfile = this.profiles.find((profile) => profile.id === id);
    if (!matchingProfile) {
      throw new Error(`Profile with ID ${id} not found.`);
    }
    return matchingProfile;
  }

  create(createProfileDto: CreateProfileDto) {
    const profile = {
      id: randomUUID(),
      ...createProfileDto,
    };
    this.profiles.push(profile);
    return profile;
  }

  update(id: string, updateProfileDto: UpdateProfileDto) {
    const profileIdx = this.profiles.findIndex((profile) => profile.id === id);
    if (profileIdx === -1) {
      throw new NotFoundException(`Profile with ID ${id} not found.`);
    }
    this.profiles[profileIdx] = {
      ...this.profiles[profileIdx],
      ...updateProfileDto,
    };
    return this.profiles[profileIdx];
  }

  delete(id: string) {
    const matchingProfileIdx = this.profiles.findIndex(
      (profile) => profile.id === id,
    );
    if (matchingProfileIdx === -1) {
      throw new NotFoundException(`Profile with ID ${id} not found.`);
    }
    this.profiles.splice(matchingProfileIdx, 1);
  }
}
