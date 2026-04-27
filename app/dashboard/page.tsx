import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DUMMY_LINKS, DUMMY_USER } from '@/lib/data';
import { ExternalLink, Plus, Settings, UserCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-lg">MyLink Dashboard</div>
          <div className="flex items-center gap-4">
            <Link href={`/${DUMMY_USER.username}`} target="_blank">
              <Button variant="outline" size="sm" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                Preview
              </Button>
            </Link>
            <UserCircle className="h-8 w-8 text-gray-400" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 mt-8 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Add New Link</CardTitle>
            <CardDescription>Create a new link to display on your profile.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2 flex-1">
                <label className="text-sm font-medium">Title</label>
                <Input placeholder="e.g. Instagram" />
              </div>
              <div className="space-y-2 flex-1">
                <label className="text-sm font-medium">URL</label>
                <Input placeholder="https://..." />
              </div>
              <Button type="button" className="w-full sm:w-auto gap-2">
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Links</h2>
          <div className="space-y-3">
            {DUMMY_LINKS.map((link) => (
              <Card key={link.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4 flex-1 truncate">
                      {link.iconUrl && (
                        <img src={link.iconUrl} alt="" className="w-8 h-8 rounded-sm shrink-0" />
                      )}
                      <div className="flex flex-col truncate">
                        <h3 className="font-medium truncate">{link.title}</h3>
                        <p className="text-sm text-gray-500 truncate">{link.url}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Settings className="h-4 w-4 text-gray-400" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
