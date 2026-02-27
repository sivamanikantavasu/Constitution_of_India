import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Award, CheckCircle2 } from 'lucide-react';

const fundamentalDuties = [
  {
    id: 1,
    duty: 'To abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem',
    category: 'Constitutional Duty'
  },
  {
    id: 2,
    duty: 'To cherish and follow the noble ideals which inspired our national struggle for freedom',
    category: 'National Pride'
  },
  {
    id: 3,
    duty: 'To uphold and protect the sovereignty, unity and integrity of India',
    category: 'National Security'
  },
  {
    id: 4,
    duty: 'To defend the country and render national service when called upon to do so',
    category: 'National Defence'
  },
  {
    id: 5,
    duty: 'To promote harmony and the spirit of common brotherhood amongst all the people of India transcending religious, linguistic and regional or sectional diversities',
    category: 'Social Harmony'
  },
  {
    id: 6,
    duty: 'To value and preserve the rich heritage of our composite culture',
    category: 'Cultural Heritage'
  },
  {
    id: 7,
    duty: 'To protect and improve the natural environment including forests, lakes, rivers, wildlife and to have compassion for living creatures',
    category: 'Environment'
  },
  {
    id: 8,
    duty: 'To develop the scientific temper, humanism and the spirit of inquiry and reform',
    category: 'Scientific Progress'
  },
  {
    id: 9,
    duty: 'To safeguard public property and to abjure violence',
    category: 'Public Property'
  },
  {
    id: 10,
    duty: 'To strive towards excellence in all spheres of individual and collective activity so that the nation constantly rises to higher levels of endeavour and achievement',
    category: 'Excellence'
  },
  {
    id: 11,
    duty: 'To provide opportunities for education to children between the age of six and fourteen years (Added by 86th Amendment)',
    category: 'Education'
  }
];

export function FundamentalDuties() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg">
          <Award className="size-8 text-green-600" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl mb-2">Fundamental Duties</h1>
          <p className="text-muted-foreground">
            The Fundamental Duties were added to the Constitution by the 42nd Amendment in 1976, 
            upon the recommendations of the Swaran Singh Committee. These duties remind citizens 
            of their moral obligations towards the nation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Article 51A</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Part IV-A of the Constitution contains the Fundamental Duties
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">11 Duties</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Originally 10 duties, the 11th was added by the 86th Amendment in 2002
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Moral Obligations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              These are non-justiciable, meaning they are not legally enforceable
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>The Eleven Fundamental Duties</CardTitle>
          <CardDescription>Every citizen of India has the following fundamental duties</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {fundamentalDuties.map((item) => (
              <div 
                key={item.id}
                className="p-4 border rounded-lg hover:bg-accent transition-colors group"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center size-10 rounded-full bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                      {item.id}
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed">{item.duty}</p>
                  </div>
                  <CheckCircle2 className="size-5 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-blue-200 bg-blue-50/50">
          <CardHeader>
            <CardTitle className="text-blue-900">Why Fundamental Duties?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-blue-800">
            <p>• Remind citizens that while enjoying rights, they also have duties</p>
            <p>• Help in promoting patriotism and upholding the unity of India</p>
            <p>• Serve as a warning against anti-national and anti-social activities</p>
            <p>• Guide citizens to develop a sense of discipline and commitment</p>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/50">
          <CardHeader>
            <CardTitle className="text-amber-900">Key Points</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-amber-800">
            <p>• Added on the recommendation of Swaran Singh Committee</p>
            <p>• Inspired by Article 29 of the Universal Declaration of Human Rights</p>
            <p>• Not enforceable by law but serve as moral obligations</p>
            <p>• Can be considered by courts while deciding constitutional validity</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
