"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { MapPin, Video, Image as ImageIcon } from "lucide-react";

const projects = [
  {
    id: 1,
    location: "Maryland Farm, Trelawney Banket",
    project: "Supply and fix of a bare shaft centrifugal pump",
    mediaType: "photo" as const,
    tag: "Pump Installation",
    placeholder: "[Image Placeholder – Maryland Farm pump]",
  },
  {
    id: 2,
    location: "Henwood Farm, Banket",
    project: "Supply and fix of a travelling boom irrigator",
    mediaType: "photo" as const,
    tag: "Travelling Boom",
    placeholder: "[Image Placeholder – Henwood travelling boom]",
  },
  {
    id: 3,
    location: "Highdog Farm, Banket",
    project: "Greenhouse construction",
    mediaType: "photo" as const,
    tag: "Greenhouse",
    placeholder: "[Image Placeholder – Greenhouse]",
  },
  {
    id: 4,
    location: "TaSAFa Farm, Mhangura",
    project: "Commercial borehole water survey, drilling and installation",
    mediaType: "video" as const,
    tag: "Borehole",
    placeholder: "[Video Placeholder – TaSAFa borehole project]",
  },
  {
    id: 5,
    location: "Sejacha Mine, Banket",
    project: "Design, supply and installation of irristand sprinklers for garden irrigation",
    mediaType: "video" as const,
    tag: "Garden Irrigation",
    placeholder: "[Video Placeholder – Sejacha garden sprinklers]",
  },
  {
    id: 6,
    location: "Stenald Farm, Shurugwi",
    project: "Solar powered drip irrigation system",
    mediaType: "photo" as const,
    tag: "Solar Drip",
    placeholder: "[Image Placeholder – Solar drip system]",
  },
];

export default function Projects() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-parchment-dark to-parchment relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Recent Projects
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            Showcasing our expertise across Zimbabwe's agricultural landscape
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="ornate-card group cursor-pointer overflow-hidden"
              variants={staggerItem}
            >
              <div className="relative h-48 bg-parchment-dark mb-4 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-xs text-primary/50 z-10">
                  {project.placeholder}
                </div>
                {project.mediaType === "video" ? (
                  <Video className="absolute top-4 right-4 w-6 h-6 text-secondary z-20" />
                ) : (
                  <ImageIcon className="absolute top-4 right-4 w-6 h-6 text-secondary z-20" />
                )}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-secondary text-primary-dark text-xs font-semibold rounded">
                    {project.tag}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-primary/70">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <p className="font-body text-sm">{project.location}</p>
                </div>
                <h3 className="font-display text-lg font-600 text-primary-dark">
                  {project.project}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


