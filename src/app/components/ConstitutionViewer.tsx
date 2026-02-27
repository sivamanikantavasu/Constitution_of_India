import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { BookOpen, Calendar, Users as UsersIcon } from 'lucide-react';

const constitutionData = {
  preamble: {
    title: "Preamble",
    content: "WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:\n\nJUSTICE, social, economic and political;\n\nLIBERTY of thought, expression, belief, faith and worship;\n\nEQUALITY of status and of opportunity; and to promote among them all\n\nFRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation;\n\nIN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION."
  },
  parts: [
    {
      id: 'part1',
      title: 'Part I - The Union and its Territory',
      articles: '1-4',
      description: 'Defines India, its territories, and the admission or establishment of new States.'
    },
    {
      id: 'part2',
      title: 'Part II - Citizenship',
      articles: '5-11',
      description: 'Deals with citizenship - its acquisition and termination.'
    },
    {
      id: 'part3',
      title: 'Part III - Fundamental Rights',
      articles: '12-35',
      description: 'Guarantees civil liberties such as equality before law, freedom of speech, and protection against discrimination.'
    },
    {
      id: 'part4',
      title: 'Part IV - Directive Principles of State Policy',
      articles: '36-51',
      description: 'Guidelines for the framing of laws by the government, aimed at establishing social and economic democracy.'
    },
    {
      id: 'part5',
      title: 'Part V - The Union',
      articles: '52-151',
      description: 'Deals with the Union Government - President, Parliament, Supreme Court, and other constitutional authorities.'
    },
    {
      id: 'part6',
      title: 'Part VI - The States',
      articles: '152-237',
      description: 'Deals with the State Governments - Governors, State Legislature, High Courts, and subordinate courts.'
    }
  ],
  schedules: [
    { number: 1, title: 'List of States and Union Territories' },
    { number: 2, title: 'Salaries and Allowances' },
    { number: 3, title: 'Forms of Oaths and Affirmations' },
    { number: 4, title: 'Allocation of Seats in Rajya Sabha' },
    { number: 5, title: 'Administration of Scheduled Areas' },
    { number: 6, title: 'Administration of Tribal Areas' },
    { number: 7, title: 'Union, State and Concurrent Lists' },
    { number: 8, title: 'Official Languages' },
    { number: 9, title: 'Validation of Land Reforms' },
    { number: 10, title: 'Anti-Defection Law' },
    { number: 11, title: 'Powers of Panchayats' },
    { number: 12, title: 'Powers of Municipalities' }
  ]
};

export function ConstitutionViewer() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">The Constitution of India</h1>
        <p className="text-muted-foreground">
          Explore the framework, structure, and content of our Constitution
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="preamble">Preamble</TabsTrigger>
          <TabsTrigger value="parts">Parts</TabsTrigger>
          <TabsTrigger value="schedules">Schedules</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <Calendar className="size-8 text-orange-600 mb-2" />
                <CardTitle>Adopted</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl">26 November 1949</p>
                <p className="text-sm text-muted-foreground mt-1">Came into force on 26 January 1950</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BookOpen className="size-8 text-green-600 mb-2" />
                <CardTitle>Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl">470 Articles</p>
                <p className="text-sm text-muted-foreground mt-1">Organized in 25 Parts, 12 Schedules</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <UsersIcon className="size-8 text-blue-600 mb-2" />
                <CardTitle>Drafting Committee</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl">Dr. B.R. Ambedkar</p>
                <p className="text-sm text-muted-foreground mt-1">Chairman of the Drafting Committee</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>The distinctive characteristics of the Indian Constitution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-medium">Longest Written Constitution</h3>
                  <p className="text-sm text-muted-foreground">
                    The Constitution of India is the longest written constitution of any sovereign country in the world.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium">Federal Structure with Unitary Features</h3>
                  <p className="text-sm text-muted-foreground">
                    Combines federal structure with unitary features, ensuring strong central authority during emergencies.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium">Parliamentary Government</h3>
                  <p className="text-sm text-muted-foreground">
                    Establishes a parliamentary system with responsible executive at both Union and State levels.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium">Fundamental Rights & Duties</h3>
                  <p className="text-sm text-muted-foreground">
                    Guarantees fundamental rights while also specifying fundamental duties for citizens.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preamble">
          <Card>
            <CardHeader>
              <CardTitle>The Preamble</CardTitle>
              <CardDescription>The soul of the Constitution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-orange-50 via-white to-green-50 p-6 rounded-lg border-l-4 border-orange-600">
                <p className="whitespace-pre-line leading-relaxed text-justify">
                  {constitutionData.preamble.content}
                </p>
              </div>
              
              <div className="mt-6 space-y-3">
                <h3 className="font-medium">Key Concepts:</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Sovereign</Badge>
                  <Badge variant="outline">Socialist</Badge>
                  <Badge variant="outline">Secular</Badge>
                  <Badge variant="outline">Democratic</Badge>
                  <Badge variant="outline">Republic</Badge>
                  <Badge variant="outline">Justice</Badge>
                  <Badge variant="outline">Liberty</Badge>
                  <Badge variant="outline">Equality</Badge>
                  <Badge variant="outline">Fraternity</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="parts">
          <Card>
            <CardHeader>
              <CardTitle>Parts of the Constitution</CardTitle>
              <CardDescription>The Constitution is divided into 25 parts</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                <Accordion type="single" collapsible className="space-y-2">
                  {constitutionData.parts.map((part) => (
                    <AccordionItem key={part.id} value={part.id}>
                      <AccordionTrigger className="hover:no-underline">
                        <div className="text-left">
                          <p className="font-medium">{part.title}</p>
                          <p className="text-sm text-muted-foreground">Articles {part.articles}</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground">{part.description}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedules">
          <Card>
            <CardHeader>
              <CardTitle>Schedules of the Constitution</CardTitle>
              <CardDescription>12 Schedules containing detailed lists and tables</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {constitutionData.schedules.map((schedule) => (
                  <div key={schedule.number} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center size-8 rounded-full bg-orange-100 text-orange-600 flex-shrink-0">
                        {schedule.number}
                      </div>
                      <div>
                        <p className="font-medium">Schedule {schedule.number}</p>
                        <p className="text-sm text-muted-foreground mt-1">{schedule.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
