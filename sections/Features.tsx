import FeatureCard from "@/components/FeatureCard";
import Tag from "@/components/Tag";
import avatar1 from "@/assets/images/avatar-lula-meyers.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar3 from "@/assets/images/avatar-ashwin-santiago.jpg";
import Avatar from "@/components/Avatar";
import Image from "next/image";
import Key from "@/components/Key";

const featuresList = [
  "Asset Library",
  "Code Preview",
  "Flow Mod",
  "Smart Sync",
  "Auto Layout",
  "Fast Search",
  "Smart Guides",
];

const featureCards = [
  {
    title: "Real Time Collaboration",
    description: "Work together seamlessly with conflict-free team editing",
  },
  {
    title: "Interactive Prototyping",
    description:
      "Engage your client with prototypes that react to user actions",
  },
  {
    title: "Keyboard Quick Actions",
    description: "Powerful commands to help you create designs more quickly",
  },
];

export default function Features() {
  return (
    <section className="flex justify-center py-24">
      <div className="container">
        <div className="flex justify-center">
          <Tag>Features</Tag>
        </div>
        <div className="flex justify-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl text-center mt-10 max-w-2xl">
            Where Power meets <span className="text-lime-400">Simplicity</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-8">
          <FeatureCard
            title={featureCards[0].title}
            description={featureCards[0].description}
          >
            <div className="aspect-video flex justify-center items-center">
              <Avatar className="z-40">
                <Image
                  src={avatar1}
                  alt="Lula Meyers"
                  className="rounded-full"
                />
              </Avatar>
              <Avatar className="-ml-6 border-indigo-500 z-30">
                <Image
                  src={avatar2}
                  alt="Florence Shaw"
                  className="rounded-full"
                />
              </Avatar>
              <Avatar className="-ml-6 border-amber-500 z-20">
                <Image
                  src={avatar3}
                  alt="Ashwin Santiago"
                  className="rounded-full"
                />
              </Avatar>
              <Avatar className="-ml-6 border-transparent">
                <div className="size-full rounded-full bg-neutral-700 flex items-center justify-center gap-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <span
                      key={i}
                      className="size-1.5 bg-white rounded-full inline-flex"
                    ></span>
                  ))}
                </div>
              </Avatar>
            </div>
          </FeatureCard>
          <FeatureCard
            title={featureCards[1].title}
            description={featureCards[1].description}
          >
            <div className="aspect-video flex justify-center items-center text-white/15">
              <h2 className="text-4xl font-extrabold text-center">
                We&apos;ve achieved{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  incredible
                </span>{" "}
                growth this year
              </h2>
            </div>
          </FeatureCard>
          <FeatureCard
            title={featureCards[2].title}
            description={featureCards[2].description}
            className="md:col-span-2 md:col-start-1 md:mx-auto lg:col-span-1 lg:col-start-auto"
          >
            <div className="aspect-video flex justify-center items-center gap-4">
              <Key className="w-28">shift</Key>
              <Key>alt</Key>
              <Key>C</Key>
            </div>
          </FeatureCard>
        </div>
        <div className="mt-12 flex flex-wrap gap-3 justify-center text-xl">
          {featuresList.map((item) => (
            <div
              key={item}
              className="bg-neutral-900 border border-white/10 inline-flex px-3 md:px-5 md:py-2 py-1.5 rounded-2xl justify-center items-center gap-3"
            >
              <span className="rounded-full bg-lime-400 text-neutral-950 inline-flex justify-center items-center size-5 text-xl">
                &#10038;
              </span>
              <span className="font-medium md:text-lg">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
