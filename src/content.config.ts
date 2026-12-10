import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const title = z.string().max(65);
const description = z.string().min(70).max(160);

const faq = z.object({ q: z.string(), a: z.string() });

// Un área de actuación = src/content/servicios/<slug>.md. El modelo es el mismo que tendrá en
// Sanity (docs/adr/0001): nada de la web depende del slug de un área, solo de estos campos.
const servicios = defineCollection({
  loader: glob({ base: './src/content/servicios', pattern: '**/*.md' }),
  schema: z
    .object({
      title,
      description,
      h1: z.string(),
      cardTitle: z.string(),
      summary: z.string(),
      // Una línea corta para el índice de la portada.
      cardHook: z.string().max(80),
      order: z.number(),
      // Asunto urgente (guardia, juicio rápido) o causa compleja. Sin él, el área no se clasifica.
      tipo: z.enum(['urgente', 'compleja']).optional(),
      // Solo en las áreas de doble lado: una entrada para el investigado y otra para la víctima.
      // La mitad del cuerpo de cada una empieza en un h2 con id igual a su `lado`.
      entradas: z
        .array(
          z.object({
            lado: z.enum(['investigado', 'victima']),
            titulo: z.string(),
            resumen: z.string().max(160),
            faqs: z.array(faq).min(2).max(4),
          }),
        )
        .length(2)
        .refine((e) => e[0].lado !== e[1].lado, { message: 'Las dos entradas tienen que ser de lados distintos' })
        .optional(),
      // Preguntas del área entera. En las de doble lado pueden faltar: cada entrada trae las suyas.
      faqs: z.array(faq).max(5).default([]),
      legalRefs: z
        .array(z.object({ label: z.string(), url: z.string().startsWith('https://www.boe.es/') }))
        .min(1),
    })
    .refine((data) => data.entradas || data.faqs.length >= 3, {
      message: 'Un área sin entradas necesita al menos tres preguntas frecuentes',
      path: ['faqs'],
    }),
});

// Un artículo = src/content/blog/<slug>.md. Con `draft: true` no se publica.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z
      .object({
        title,
        description,
        h1: z.string(),
        lead: z.string().optional(),
        // Portada propia, relativa al .md (p. ej. '../../assets/foto.webp'). Sin ella se usa la portada por defecto.
        image: image().optional(),
        imageAlt: z.string().optional(),
        // Para artículos urgentes: tarjeta de WhatsApp arriba del todo, con este título.
        urgencyTitle: z.string().optional(),
        datePublished: z.coerce.date(),
        dateModified: z.coerce.date().optional(),
        cluster: z.enum(['detenido', 'citaciones', 'violencia', 'delitos-leves', 'sentencia', 'extranjeros', 'justicia-gratuita']),
        draft: z.boolean().default(false),
      })
      .refine((data) => !data.image || data.imageAlt, {
        message: 'Una portada propia necesita imageAlt',
        path: ['imageAlt'],
      }),
});

export const collections = { servicios, blog };
