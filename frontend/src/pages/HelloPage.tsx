import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const HelloPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Hello World! 👋
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Welcome to your React + Vite app!
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This is a simple hello world application built with modern web technologies.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};