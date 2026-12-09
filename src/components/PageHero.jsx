import React from 'react';
import '../pages/ProjectsPage.css';

export default function PageHero({ eyebrow, title, description, image, alt }) {
  return (
    <section id="projects-hero">
      <div className="container py-section">
        <div
          className="font-mono uppercase text-lg font-semibold leading-tight text-primary-500"
          style={{ marginBottom: '0.375rem' }}
        >
          {eyebrow}
        </div>
        <div className="mt-2 grid gap-2 lg:grid-cols-5 lg:gap-12">
          <div className="font-display text-3xl md:text-4xl font-semibold lg:text-5xl lg:col-span-2">
            <h1>{title}</h1>
          </div>
          <div className="[&_a]:underline text-lg self-end lg:col-span-3">
            <p>{description}</p>
          </div>
        </div>
        <div className="relative flex flex-col gap-3 lg:gap-0 lg:items-end">
          <div className="mt-8 aspect-[32/9] overflow-hidden border w-full">
            <img
              onError={(e) => e.target.setAttribute('data-error', 1)}
              width="400"
              height="650"
              alt={alt || title}
              loading="lazy"
              src={image}
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
