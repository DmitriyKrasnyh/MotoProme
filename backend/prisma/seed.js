import { PrismaClient } from '@prisma/client';
import { bikes } from '../data/bikes.js';
import { reviews } from '../data/reviews.js';

const prisma = new PrismaClient();

async function main() {
  console.log('Очищаю таблицы...');
  await prisma.application.deleteMany();
  await prisma.review.deleteMany();
  await prisma.bike.deleteMany();

  console.log('Загружаю мотоциклы...');
  for (const bike of bikes) {
    await prisma.bike.create({
      data: {
        id:       bike.id,
        brand:    bike.brand,
        name:     bike.name,
        cat:      bike.cat,
        price:    bike.price,
        cc:       bike.cc,
        hp:       bike.hp,
        kg:       bike.kg,
        year:     bike.year,
        topSpeed: bike.topSpeed,
        accel:    bike.accel,
        tank:     bike.tank,
        pop:      bike.pop,
        stock:    bike.stock,
        img:      bike.img,
        gallery:  JSON.stringify(bike.gallery),
        badges:   JSON.stringify(bike.badges),
        desc:     bike.desc,
      }
    });
  }

  console.log('Загружаю отзывы...');
  for (const review of reviews) {
    await prisma.review.create({
      data: {
        bikeId: review.bikeId,
        name:   review.name,
        av:     review.av,
        rating: review.rating,
        date:   review.date,
        text:   review.text,
      }
    });
  }

  console.log(`✓ ${bikes.length} мотоциклов, ${reviews.length} отзывов загружено`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
