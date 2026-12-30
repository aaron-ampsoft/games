//import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  Code,
  /*
  Database,
  Palette,
  Shield,
  Zap,
  Globe,
  Check,
  Info,
  AlertTriangle,
  Download,
  Users,
  BarChart3,
  */
} from 'lucide-react';

import { Button } from '@/shared/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  //CardFooter,
  CardHeader,
  CardTitle
} from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';

import CompanyHeader from '@components/CompanyHeader';
import { COMPANY } from '@utils/constants';
import { HOMEPAGE_TEST_ID } from '@test/constants'

interface GameData {
    title: string,
    path: string,
    description: string,
    icon: React.ComponentType<React.HTMLAttributes<HTMLDivElement>> | null,
    testId: string,
};

const Games : Array<GameData> = [

];

const footer = {
  title: 'Links',
  description: 'List of references',
  navigation: [
    {
      icon: Code,
      button: 'outline' as const,
      label: 'GitHub',
      url: COMPANY.GITHUB,
      testId: HOMEPAGE_TEST_ID.FOOTER_GITHUB_BUTTON,
    },
  ],
  techStack: [
    {
      name: 'Three.js',
      url: 'https://threejs.org/',
    },
  ]
};

function HomePage() {
  return (
    <div className="min-h-screen bg-background-primary text-text-primary antialiased">
      {/* Company Section */}
      <section className="relative overflow-hidden" data-testid={HOMEPAGE_TEST_ID.COMPANY_SECTION}>
        <div className="absolute inset-0 bg-linear-to-br from-accent-primary/10 to-accent-secondary/10"></div>
        <div className="relative container mx-auto px-4 py-16 sm:py-20">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <CompanyHeader />
          </motion.div>
        </div>
      </section>

      {/* Game Section */}
      <section className="py-16" data-testid={HOMEPAGE_TEST_ID.GAME_SECTION}>
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Game Library
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Explore our full range of local-first games.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Games */}
            {Games.map((game, index) => (
              <Card key={index} data-testid={game.testId}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 mb-3">
                    {game.icon && 
                      <game.icon className="h-6 w-6 flex-shrink-0" />
                    }
                    <span>{game.title}</span>
                  </CardTitle>
                  <CardDescription>
                    {game.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-col md:grid md:grid-cols-2 gap-3">
                    <Button
                      type="button"
                      onClick={() =>
                        window.open(game.path,'_self')
                      }
                      className="cursor-pointer"
                      data-testid={HOMEPAGE_TEST_ID.GAME_PLAY_BUTTON}
                    >
                      Play
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="py-16" data-testid={HOMEPAGE_TEST_ID.FOOTER_SECTION}>
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {footer.title}
            </h2>
            <p className="text-lg text-text-secondary mb-8 mx-auto">
              {footer.description}
            </p>
            <div className="flex justify-center gap-4 mb-6">
              {footer.navigation.map((item, index) => (
                <Button
                  key={index}
                  variant={item.button}
                  size="lg"
                  onClick={() =>
                    window.open(item.url, '_blank')
                  }
                  className="cursor-pointer"
                  data-testid={item.testId}
                >
                  <item.icon className="w-5 h-5 mr-2" />
                  {item.label}
                </Button>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap justify-center gap-2">
              {footer.techStack.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  <Badge variant="outline">
                    <Link to={tech.url} target="_blank">{tech.name}</Link>
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export { Games };
export default HomePage;