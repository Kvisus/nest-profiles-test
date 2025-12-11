"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let ProfilesService = class ProfilesService {
    profiles = [
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'Brian May',
            description: "Queen's guitarist",
        },
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'John Lennon',
            description: "Beatles' guitarist",
        },
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'Paul McCartney',
            description: "Beatles' bassist",
        },
        {
            id: (0, crypto_1.randomUUID)(),
            name: 'George Harrison',
            description: "Beatles' guitarist",
        },
    ];
    findAll() {
        return this.profiles;
    }
    findOne(id) {
        const matchingProfile = this.profiles.find((profile) => profile.id === id);
        if (!matchingProfile) {
            throw new Error(`Profile with ID ${id} not found.`);
        }
        return matchingProfile;
    }
    create(createProfileDto) {
        const profile = {
            id: (0, crypto_1.randomUUID)(),
            ...createProfileDto,
        };
        this.profiles.push(profile);
        return profile;
    }
    update(id, updateProfileDto) {
        const profileIdx = this.profiles.findIndex((profile) => profile.id === id);
        if (profileIdx === -1) {
            throw new common_1.NotFoundException(`Profile with ID ${id} not found.`);
        }
        this.profiles[profileIdx] = {
            ...this.profiles[profileIdx],
            ...updateProfileDto,
        };
        return this.profiles[profileIdx];
    }
    delete(id) {
        const matchingProfileIdx = this.profiles.findIndex((profile) => profile.id === id);
        if (matchingProfileIdx === -1) {
            throw new common_1.NotFoundException(`Profile with ID ${id} not found.`);
        }
        this.profiles.splice(matchingProfileIdx, 1);
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)()
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map