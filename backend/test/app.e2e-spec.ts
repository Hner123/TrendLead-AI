process.env.PRISMA_SKIP_CONNECT = 'true';
process.env.QUEUES_ENABLED = 'false';
process.env.QUEUE_PROCESSORS_ENABLED = 'false';

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    await app.init();
  });

  it('/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect(({ body }) => {
        expect(body.status).toBe('ok');
      });
  });

  it('/organizations (GET) requires auth', () => {
    return request(app.getHttpServer()).get('/api/v1/organizations').expect(401);
  });

  afterEach(async () => {
    if (app) {
      await app.close();
    }
  });
});
