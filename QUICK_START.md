# Quick Start Guide - Frontend Development

## 🎯 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables
Create `.env.local` with Clerk credentials:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/files
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/files
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open in Browser
```
http://localhost:3000
```

## 📦 Using Existing Components

### Import Components
```jsx
// Option 1: Individual imports
import { Button } from '@/app/components/Button';
import { Card } from '@/app/components/Card';

// Option 2: Barrel import (recommended)
import { Button, Card, Input, FileList } from '@/app/components';
```

### Quick Component Examples

#### Button
```jsx
<Button>Click me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button disabled>Disabled</Button>
```

#### Card
```jsx
<Card padding="lg">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

#### Input
```jsx
<Input 
  placeholder="Search..." 
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
```

#### File List
```jsx
<FileList
  files={files}
  onDelete={(id) => deleteFile(id)}
  onShare={(id) => shareFile(id)}
/>
```

## 🏗️ Creating a New Page

### Step 1: Create Page Directory
```bash
mkdir app/my-feature
touch app/my-feature/page.js
```

### Step 2: Create Page Component
```jsx
'use client';

import { Button, Card, Input } from '@/app/components';

export default function MyFeaturePage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--on-surface)]">
            My Feature
          </h1>
          <p className="text-[var(--on-surface-variant)]">
            Feature description
          </p>
        </div>

        {/* Content */}
        <Card padding="lg">
          <h2 className="text-xl font-semibold text-[var(--on-surface)] mb-4">
            Section Title
          </h2>
          <Button>Action Button</Button>
        </Card>
      </div>
    </div>
  );
}
```

### Step 3: Update Header Navigation (if needed)
Edit `app/components/Header.js` to add your route:
```jsx
<Link href="/my-feature">My Feature</Link>
```

## 🔧 Creating a New Component

### Step 1: Create Component File
```bash
touch app/components/MyComponent.js
```

### Step 2: Write Component
```jsx
export function MyComponent({ 
  prop1, 
  prop2 = 'default', 
  className = '',
  ...props 
}) {
  const baseStyles = `
    flex items-center gap-2 transition-all duration-150
    rounded-lg
  `;

  return (
    <div className={`${baseStyles} ${className}`} {...props}>
      {prop1}
    </div>
  );
}
```

### Step 3: Export from index.js
Edit `app/components/index.js`:
```jsx
export { MyComponent } from './MyComponent';
```

### Step 4: Use in Pages
```jsx
import { MyComponent } from '@/app/components';

export default function Page() {
  return <MyComponent prop1="Value" />;
}
```

## 🎨 Using the Design System

### Color Variables
```jsx
// In classNames
className="text-[var(--primary)]"
className="bg-[var(--surface-container)]"
className="border border-[var(--outline)]"

// In inline styles
style={{ color: 'var(--primary)' }}
```

### Spacing Variables
```jsx
// Padding
className="p-[var(--space-md)]"
className="px-[var(--space-lg)]"
className="py-[var(--space-sm)]"

// Margins
className="m-[var(--space-md)]"
className="mb-[var(--space-lg)]"

// Gaps
className="gap-[var(--space-md)]"
```

### Typography
```jsx
// Headings
<h1 className="text-[var(--h1-font-size)] font-[var(--h1-font-weight)]">
<h2 className="text-[var(--h2-font-size)] font-[var(--h2-font-weight)]">

// Body text
<p className="text-[var(--body-font-size)] text-[var(--on-surface)]">

// Secondary text
<span className="text-sm text-[var(--on-surface-variant)]">
```

## 🧠 State Management Patterns

### Simple Component State
```jsx
'use client';
import { useState } from 'react';

export default function MyComponent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
    </div>
  );
}
```

### Form State
```jsx
'use client';
import { useState } from 'react';
import { Input, Button } from '@/app/components';

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <Button type="submit">Login</Button>
    </form>
  );
}
```

### List with Actions
```jsx
'use client';
import { useState } from 'react';
import { FileList } from '@/app/components';

export default function FilesPage() {
  const [files, setFiles] = useState([
    { id: '1', name: 'file.pdf', size: 1024, ... },
  ]);

  const handleDelete = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  return <FileList files={files} onDelete={handleDelete} />;
}
```

## 🔐 Protected Routes

### Check Authentication
```jsx
'use client';
import { useUser } from '@clerk/nextjs';
import { Card } from '@/app/components';

export default function ProtectedPage() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <Card>
        <p>Please sign in to access this page</p>
      </Card>
    );
  }

  return (
    <div>
      <h1>Welcome, {user.firstName}!</h1>
    </div>
  );
}
```

### Conditional Rendering Based on Auth
```jsx
'use client';
import { Show } from '@clerk/nextjs';
import { Button } from '@/app/components';

export default function Header() {
  return (
    <div>
      <Show when="signed-out">
        <Button>Sign In</Button>
      </Show>
      <Show when="signed-in">
        <Button>Go to Dashboard</Button>
      </Show>
    </div>
  );
}
```

## 🎯 Common Tasks

### Add a Search Filter
```jsx
'use client';
import { useState } from 'react';
import { Input } from '@/app/components';

export default function SearchExample() {
  const [query, setQuery] = useState('');
  const items = ['Apple', 'Banana', 'Cherry'];
  
  const filtered = items.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <Input
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filtered.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
```

### Handle Form Submission
```jsx
'use client';
import { useState } from 'react';
import { Input, Button } from '@/app/components';

export default function FormExample() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: JSON.stringify({ /* form data */ }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }

      console.log('Success!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-[var(--error)]">{error}</div>}
      <Input type="email" placeholder="Email" required />
      <Button disabled={loading} type="submit">
        {loading ? 'Submitting...' : 'Submit'}
      </Button>
    </form>
  );
}
```

## 🐛 Debugging Tips

### Check Component Props
```jsx
export function MyComponent(props) {
  console.log('MyComponent props:', props);
  return <div>{props.children}</div>;
}
```

### Inspect State Changes
```jsx
const [count, setCount] = useState(0);

useEffect(() => {
  console.log('Count changed:', count);
}, [count]);
```

### React DevTools
1. Install [React DevTools](https://react-devtools-extension.com/) browser extension
2. Open DevTools and navigate to "Components" tab
3. Inspect component props and state

### Style Debugging
```jsx
// Temporarily add outline to see spacing
className="border-2 border-red-500"

// Check computed styles
element.style.cssText
```

## 📚 Resources

- [Component Architecture](./COMPONENT_ARCHITECTURE.md)
- [Design System](./DESIGN_SYSTEM_IMPLEMENTATION.md)
- [Architecture Diagrams](./ARCHITECTURE_DIAGRAMS.md)
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Clerk Docs](https://clerk.com/docs)

## 💡 Pro Tips

1. **Use Mobile-First Design** - Style mobile, then add breakpoints
2. **Leverage Design Tokens** - Never hardcode colors or spacing
3. **Keep Components Small** - Easier to test and reuse
4. **Use Meaningful Names** - Code is read more than written
5. **Comment Complex Logic** - Help your future self
6. **Test Responsive** - Always check mobile, tablet, desktop
7. **Check Accessibility** - Keyboard nav, color contrast, ARIA labels
8. **Performance** - Lazy load images, code split routes

## 🚀 Next Steps

1. ✅ Setup project
2. ✅ Understand component structure
3. ✅ Learn design system tokens
4. 🔲 Build new features using existing components
5. 🔲 Create reusable components for your features
6. 🔲 Add API integration
7. 🔲 Write tests
8. 🔲 Deploy to production

Happy coding! 🎉
