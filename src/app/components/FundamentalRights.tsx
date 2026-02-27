import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { ShieldCheck } from 'lucide-react';

const fundamentalRights = [
  {
    id: 'right1',
    title: 'Right to Equality (Articles 14-18)',
    articles: [
      { number: 14, title: 'Equality before law', description: 'The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.' },
      { number: 15, title: 'Prohibition of discrimination', description: 'The State shall not discriminate against any citizen on grounds of religion, race, caste, sex, or place of birth.' },
      { number: 16, title: 'Equality of opportunity', description: 'There shall be equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State.' },
      { number: 17, title: 'Abolition of Untouchability', description: 'Untouchability is abolished and its practice in any form is forbidden.' },
      { number: 18, title: 'Abolition of titles', description: 'No title, not being a military or academic distinction, shall be conferred by the State.' }
    ]
  },
  {
    id: 'right2',
    title: 'Right to Freedom (Articles 19-22)',
    articles: [
      { number: 19, title: 'Protection of six rights', description: 'All citizens shall have the right to freedom of speech and expression, assembly, association, movement, residence, and profession.' },
      { number: 20, title: 'Protection from conviction', description: 'No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the act.' },
      { number: 21, title: 'Protection of life', description: 'No person shall be deprived of his life or personal liberty except according to procedure established by law.' },
      { number: 22, title: 'Protection against arrest', description: 'No person who is arrested shall be detained in custody without being informed of the grounds for such arrest.' }
    ]
  },
  {
    id: 'right3',
    title: 'Right against Exploitation (Articles 23-24)',
    articles: [
      { number: 23, title: 'Prohibition of traffic', description: 'Traffic in human beings and forced labour are prohibited and any contravention shall be an offence punishable by law.' },
      { number: 24, title: 'Prohibition of child labour', description: 'No child below the age of fourteen years shall be employed to work in any factory or mine or engaged in any other hazardous employment.' }
    ]
  },
  {
    id: 'right4',
    title: 'Right to Freedom of Religion (Articles 25-28)',
    articles: [
      { number: 25, title: 'Freedom of conscience', description: 'All persons are equally entitled to freedom of conscience and the right to freely profess, practice, and propagate religion.' },
      { number: 26, title: 'Freedom to manage religious affairs', description: 'Every religious denomination shall have the right to establish and maintain institutions for religious and charitable purposes.' },
      { number: 27, title: 'Freedom from taxation', description: 'No person shall be compelled to pay any taxes for the promotion or maintenance of any particular religion.' },
      { number: 28, title: 'Freedom from religious instruction', description: 'No religious instruction shall be provided in any educational institution wholly maintained out of State funds.' }
    ]
  },
  {
    id: 'right5',
    title: 'Cultural and Educational Rights (Articles 29-30)',
    articles: [
      { number: 29, title: 'Protection of minorities', description: 'Any section of citizens having a distinct language, script, or culture shall have the right to conserve the same.' },
      { number: 30, title: 'Right to establish institutions', description: 'All minorities shall have the right to establish and administer educational institutions of their choice.' }
    ]
  },
  {
    id: 'right6',
    title: 'Right to Constitutional Remedies (Article 32)',
    articles: [
      { number: 32, title: 'Remedies for enforcement', description: 'The right to move the Supreme Court for the enforcement of fundamental rights is guaranteed. Dr. Ambedkar called this the "heart and soul" of the Constitution.' }
    ]
  }
];

export function FundamentalRights() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-gradient-to-br from-orange-100 to-green-100 rounded-lg">
          <ShieldCheck className="size-8 text-orange-600" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl mb-2">Fundamental Rights</h1>
          <p className="text-muted-foreground">
            The Fundamental Rights guaranteed by the Indian Constitution are the basic human rights of all citizens. 
            These rights apply irrespective of race, place of birth, religion, caste, creed, or gender.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Articles 12-35</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Part III of the Constitution contains provisions related to Fundamental Rights
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">6 Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Rights are organized into six main categories for better understanding
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Enforceable by Courts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Citizens can approach courts if their fundamental rights are violated
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Explore Fundamental Rights</CardTitle>
          <CardDescription>Click on each category to learn more about specific rights</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <Accordion type="single" collapsible className="space-y-3">
              {fundamentalRights.map((category) => (
                <AccordionItem 
                  key={category.id} 
                  value={category.id}
                  className="border rounded-lg px-4 bg-card"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="text-left">
                      <p className="font-medium">{category.title}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      {category.articles.map((article) => (
                        <div key={article.number} className="p-4 bg-muted/50 rounded-lg">
                          <div className="flex items-start gap-3">
                            <Badge className="mt-1">Art. {article.number}</Badge>
                            <div className="flex-1">
                              <p className="font-medium mb-1">{article.title}</p>
                              <p className="text-sm text-muted-foreground">{article.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="border-orange-200 bg-orange-50/50">
        <CardHeader>
          <CardTitle className="text-orange-900">Important Note</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-orange-800">
            Fundamental Rights are not absolute and are subject to reasonable restrictions. 
            The State can impose restrictions in the interest of public order, morality, sovereignty, 
            and integrity of India. Article 32 guarantees the right to constitutional remedies, 
            allowing citizens to approach the Supreme Court for enforcement of these rights.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
