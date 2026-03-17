import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { HitTemplateService } from '../services/hit-template.service';
import { CreateHitTemplateDto } from '../dto/create-hit-template.dto';

@Controller('hit-mode/templates')
export class HitTemplateController {
  constructor(private readonly hitTemplateService: HitTemplateService) {}

  @Post()
  async create(@Body() createDto: CreateHitTemplateDto) {
    try {
      const template = await this.hitTemplateService.create(createDto);
      return {
        statusCode: HttpStatus.CREATED,
        message: 'Template created successfully',
        data: template,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create template',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get()
  async findAll() {
    try {
      const templates = await this.hitTemplateService.findAll();
      return {
        statusCode: HttpStatus.OK,
        data: templates,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch templates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    try {
      const template = await this.hitTemplateService.findById(id);
      if (!template) {
        throw new HttpException('Template not found', HttpStatus.NOT_FOUND);
      }
      return {
        statusCode: HttpStatus.OK,
        data: template,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch template',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateDto: Partial<CreateHitTemplateDto>,
  ) {
    try {
      const template = await this.hitTemplateService.update(id, updateDto);
      if (!template) {
        throw new HttpException('Template not found', HttpStatus.NOT_FOUND);
      }
      return {
        statusCode: HttpStatus.OK,
        message: 'Template updated successfully',
        data: template,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update template',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    try {
      const template = await this.hitTemplateService.delete(id);
      if (!template) {
        throw new HttpException('Template not found', HttpStatus.NOT_FOUND);
      }
      return {
        statusCode: HttpStatus.OK,
        message: 'Template deleted successfully',
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete template',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
