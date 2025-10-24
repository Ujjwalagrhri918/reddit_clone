# Reddit Clone

A Reddit-like social media platform built with React, featuring a dark theme and interactive post functionality.

## Features

- **Dark Theme**: Reddit-inspired dark color scheme
- **Interactive Posts**: Upvote, downvote, and comment on posts
- **Add New Posts**: Create posts with title, content, and optional images
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Interactions**: Vote counts and comment counts update dynamically

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Reddit_Clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── Header.css
│   ├── PostCard.js        # Individual post component
│   ├── PostCard.css
│   ├── AddPost.js         # Create new post form
│   └── AddPost.css
├── data/
│   └── posts.js           # Static post data
├── App.js                 # Main application component
├── App.css               # Main application styles
├── index.js              # Application entry point
└── index.css             # Global styles
```

## Features in Detail

### Post Interactions
- **Voting**: Click the upvote/downvote arrows to vote on posts
- **Comments**: Click "Comments" to expand the comment section
- **Add Comments**: Write and submit comments on posts
- **Create Posts**: Use the "Create Post" button to add new content

### Visual Design
- **Reddit-like Layout**: Familiar interface similar to Reddit
- **Dark Theme**: Easy on the eyes with proper contrast
- **Responsive**: Adapts to different screen sizes
- **Hover Effects**: Interactive elements with smooth transitions

## Customization

### Adding More Posts
Edit `src/data/posts.js` to add more static posts or modify existing ones.

### Styling
All CSS files are modular and can be customized:
- `src/index.css` - Global styles
- `src/App.css` - Main layout styles
- Component-specific CSS files for individual components

### Adding Features
The component structure makes it easy to add new features:
- New components can be added to the `components/` directory
- State management is handled in `App.js`
- Data can be extended in the `data/` directory

## Technologies Used

- **React 18** - Frontend framework
- **CSS3** - Styling with custom properties
- **JavaScript ES6+** - Modern JavaScript features
- **HTML5** - Semantic markup

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
