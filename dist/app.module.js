"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HttpExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const core_1 = require("@nestjs/core");
const zod_1 = require("zod");
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const profiles_module_1 = require("./profiles/profiles.module");
let HttpExceptionFilter = HttpExceptionFilter_1 = class HttpExceptionFilter extends core_1.BaseExceptionFilter {
    logger = new common_1.Logger(HttpExceptionFilter_1.name);
    catch(exception, host) {
        if (exception instanceof nestjs_zod_1.ZodSerializationException) {
            const zodError = exception.getZodError();
            if (zodError instanceof zod_1.ZodError) {
                this.logger.error(`ZodSerializationException: ${zodError.message}`);
            }
        }
        super.catch(exception, host);
    }
};
HttpExceptionFilter = HttpExceptionFilter_1 = __decorate([
    (0, common_1.Catch)(common_1.HttpException)
], HttpExceptionFilter);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [profiles_module_1.ProfilesModule],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_PIPE,
                useClass: nestjs_zod_1.ZodValidationPipe,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: nestjs_zod_1.ZodSerializerInterceptor,
            },
            {
                provide: core_1.APP_FILTER,
                useClass: HttpExceptionFilter,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map