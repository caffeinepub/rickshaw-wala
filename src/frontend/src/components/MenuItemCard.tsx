import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { MenuItem } from '../backend';

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const formatPrice = (price: bigint) => {
    return `₹${price.toString()}`;
  };

  return (
    <Card
      className={`border-2 border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow ${
        !item.isAvailable ? 'opacity-60' : ''
      }`}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className={`text-red-900 dark:text-red-100 ${!item.isAvailable ? 'line-through' : ''}`}>
            {item.name}
          </CardTitle>
          {!item.isAvailable && (
            <Badge variant="destructive" className="text-xs">
              Unavailable
            </Badge>
          )}
        </div>
        <CardDescription className="text-red-700 dark:text-red-300">
          {item.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-orange-600 dark:text-orange-400">
            {formatPrice(item.price)}
          </span>
          {item.isAvailable && (
            <Badge variant="outline" className="text-green-600 border-green-600 dark:text-green-400 dark:border-green-400">
              Available
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
