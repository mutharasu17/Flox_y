# FaithConnect Mobile App - Complete UX/UI Blueprint

## 1. App Identity + UX Theme

### Brand Vibe
**Peaceful • Spiritual • Premium • Welcoming**

The FaithConnect app embodies a sanctuary in digital form—a place where faith meets community. The design language speaks through:
- **Calming color palette**: Deep blues (#1A365D), soft whites (#F7FAFC), warm golds (#D4AF37)
- **Gentle animations**: Fade-ins, soft bounces, peaceful transitions
- **Spacious layouts**: Breathing room between elements, generous padding
- **Warm typography**: Rounded sans-serif for approachability, serif accents for reverence

### Primary User Emotions & UX Goals
1. **Comfort**: Users feel safe sharing prayers and vulnerabilities
2. **Belonging**: Strong sense of community connection
3. **Encouragement**: Uplifting content and supportive interactions
4. **Peace**: Stress-free navigation, no overwhelming choices
5. **Growth**: Clear pathways to spiritual development

---

## 2. User Personas

### Persona 1: Sarah - New Believer (Age 24)
**Background**: Recently started attending church, exploring faith  
**Tech Savvy**: High (uses Instagram, TikTok daily)  
**Goals**: 
- Learn about faith through sermons
- Connect with welcoming community
- Ask questions without judgment

**Pain Points**:
- Intimidated by church jargon
- Doesn't know anyone yet
- Needs guidance on where to start

**App Usage**:
- Primary tabs: Sermons (learning), Prayer (support)
- Needs: Clear onboarding, beginner-friendly content tags
- Frequency: 3-4x/week, mostly evenings

---

### Persona 2: Marcus - Regular Member (Age 42)
**Background**: 5+ years at church, family man, active volunteer  
**Tech Savvy**: Medium (uses Facebook, email)  
**Goals**:
- Stay updated on church events
- Support others through prayer
- Share worship music with family

**Pain Points**:
- Busy schedule, needs quick access
- Wants to involve kids in faith
- Misses event announcements

**App Usage**:
- Primary tabs: Events (planning), Music (family worship), Prayer (ministry)
- Needs: Calendar sync, family-friendly content filters
- Frequency: Daily, quick check-ins

---

### Persona 3: Pastor Linda - Worship Leader (Age 38)
**Background**: Church staff, leads worship team, counsels members  
**Tech Savvy**: Medium-High  
**Goals**:
- Monitor prayer requests for pastoral care
- Share sermon content
- Engage with congregation digitally

**Pain Points**:
- Needs to respond to urgent prayers
- Wants analytics on sermon engagement
- Balances multiple communication channels

**App Usage**:
- All tabs actively used
- Needs: Push notifications for prayers, content management tools
- Frequency: Multiple times daily

---

## 3. First-Time User Experience (FTUE)

### Onboarding Journey (5 Screens)

#### Screen 1: Welcome Splash
**Visual**: Soft gradient background (blue to white), church silhouette, warm light rays  
**Copy**: 
- Headline: "Welcome to FaithConnect"
- Subtext: "Your faith community, always with you"
- CTA: "Get Started" button (gold accent)

**Duration**: 2 seconds auto-advance OR tap to continue

---

#### Screen 2: Value Proposition Carousel
**3 Slides** (swipeable):

**Slide 1 - Sermons**  
Icon: 📖 Book with light  
Headline: "Grow in Faith"  
Body: "Access inspiring sermons anytime, anywhere"

**Slide 2 - Community**  
Icon: 🙏 Praying hands circle  
Headline: "Never Pray Alone"  
Body: "Share requests and support your faith family"

**Slide 3 - Connection**  
Icon: 📅 Calendar heart  
Headline: "Stay Connected"  
Body: "Events, music, and community in one place"

**Navigation**: Dots indicator, "Skip" (top right), "Next" / "Continue" button

---

#### Screen 3: Authentication
**Options**:
1. **Continue with Email** (primary button - blue)
2. **Continue with Phone** (secondary button - outline)
3. Divider: "or"
4. Social options: Google, Apple (icon buttons)

**Footer**: 
- "By continuing, you agree to our Terms & Privacy Policy" (linked)

**Behavior**:
- Email → SignUpScreen with email/password fields
- Phone → PhoneLoginScreen with country code picker
- Social → OAuth flow → Profile setup

---

#### Screen 4: Permissions Request
**Sequential prompts** (one at a time):

**4a. Notifications**  
Icon: 🔔  
Headline: "Stay Updated"  
Body: "Get notified about prayer updates, event reminders, and messages"  
Buttons: "Enable Notifications" | "Not Now"

**4b. Media Access** (if user wants to upload profile photo)  
Icon: 📷  
Headline: "Personalize Your Profile"  
Body: "Add a photo so your community can recognize you"  
Buttons: "Allow Access" | "Skip"

**Design Note**: Use native iOS/Android permission dialogs, preceded by these explanation screens

---

#### Screen 5: Profile Setup
**Required Fields**:
- Profile Photo (optional, camera icon placeholder)
- Full Name* (text input)
- Church/Community* (searchable dropdown)
  - Option: "My church isn't listed" → Request form

**Optional Fields** (collapsible "Add More" section):
- Bio (100 char limit)
- Location (city)
- Interests (tags: Worship, Prayer, Youth Ministry, etc.)

**CTA**: "Complete Profile" button (disabled until required fields filled)

**Skip Option**: "I'll do this later" (bottom link) → Goes to app with incomplete profile banner

---

#### Post-FTUE: First Launch
**Landing Tab**: Sermons (default)  
**Overlay Tutorial**: Dismissible tooltips pointing to:
1. Bottom nav tabs (5 icons highlighted)
2. Search icon (top right)
3. "Tap here to start exploring" on first sermon card

**Welcome Message**: Toast notification: "Welcome, [Name]! 🙏 Explore sermons or share a prayer request"

---

## 4. Navigation UX Behavior

### Bottom Tab Bar (Always Visible)

**Tab Order** (left to right):
1. 📖 Sermons
2. 📅 Events  
3. 🎵 Music
4. 🙏 Prayer
5. 👤 Profile

**Visual States**:
- **Active**: Gold icon + label, subtle scale (1.1x)
- **Inactive**: Gray icon + label (60% opacity)
- **Badge**: Red dot for new prayers/messages (Prayer, Profile tabs)

---

### Navigation Behaviors

#### Default Landing Tab
**Sermons** - Most universally relevant content

**Exception**: If user arrives via deep link (notification), open target screen

---

#### Back Button Logic
**Android Hardware Back**:
- In nested screen → Go back in stack
- In root tab screen → Exit app (show confirmation: "Exit FaithConnect?")

**iOS Swipe Back**:
- Standard left-edge swipe gesture in nested screens
- No swipe on tab root screens

**In-App Back Button** (top left):
- Only shown in nested screens (not tab roots)
- Icon: ← arrow
- Action: Pop navigation stack

---

#### Deep Linking Behavior

**Notification Tap Examples**:

1. **"New prayer request from Sarah"**  
   → Opens Prayer tab → Scrolls to Sarah's request → Highlights card (subtle pulse)

2. **"Sermon: 'Finding Peace' has new comments"**  
   → Opens Sermons tab → Sermon detail screen → Scrolls to comments

3. **"Event tomorrow: Youth Night"**  
   → Opens Events tab → Event detail screen

**URL Scheme**: `faithconnect://`  
**Deep Link Patterns**:
- `faithconnect://sermons/:sermonId`
- `faithconnect://events/:eventId`
- `faithconnect://prayers/:prayerId`
- `faithconnect://profile/:userId`

**Behavior**:
- If user not logged in → Save deep link → Show login → Navigate after auth
- If app in background → Animate to target screen
- If app closed → Launch → Navigate after splash

---

#### Mini Music Player Behavior

**Persistent Player** (appears above tab bar when music playing):

**Collapsed State** (60px height):
- Album art thumbnail (left, 48x48px)
- Song title + artist (center, truncated)
- Play/Pause button (right)
- Tap anywhere → Expands to full player

**Full Player** (modal overlay):
- Large album art (300x300px)
- Song title, artist, album
- Progress bar (seekable)
- Controls: Previous, Play/Pause, Next, Shuffle, Repeat
- Lyrics button (bottom)
- Close button (top right) → Returns to collapsed

**Cross-Tab Behavior**:
- Player persists when switching tabs
- Music continues playing in background
- Collapsed player visible on all tabs except Music tab (shows full controls)

**Edge Cases**:
- If user navigates to Music tab → Collapsed player hides, full controls in tab
- If user starts new song → Smooth transition, no interruption
- If song ends → Auto-play next OR show "Replay" button (based on queue)

---

## 5. Tab-by-Tab UX Design

## TAB 1: SERMONS 📖

### Main Screen: Sermon Library

**Header**:
- Title: "Sermons" (left, bold, 24px)
- Search icon (right) → Search screen
- Filter icon (right) → Filter modal

**View Toggle** (below header):
- Grid icon | List icon (segmented control)
- Default: Grid view

**Content Area**:

**Grid View** (2 columns, masonry layout):
- Card design:
  - Thumbnail image (16:9 aspect ratio, rounded corners 12px)
  - Gradient overlay (bottom, dark to transparent)
  - Title (white text, bottom left, 16px bold)
  - Speaker name (white text, 12px, below title)
  - Duration badge (top right, semi-transparent pill: "32 min")
  - Play icon overlay (center, appears on press)

**List View** (single column):
- Row design:
  - Thumbnail (left, 80x80px, rounded 8px)
  - Title (right, 16px bold, 2 lines max)
  - Speaker + date (14px gray, below title)
  - Duration + download icon (right side)
  - Divider line between rows

**Infinite Scroll**: Load 20 sermons at a time, skeleton loaders for next batch

---

**Empty State**:
- Icon: 📖 Large book illustration
- Headline: "No Sermons Yet"
- Body: "Check back soon for inspiring messages"
- CTA: "Explore Events" button (redirects to Events tab)

**Loading State**:
- Skeleton cards (pulsing gray rectangles matching grid/list layout)
- 6 skeleton cards initially

**Error State**:
- Icon: ⚠️ Alert symbol
- Headline: "Couldn't Load Sermons"
- Body: "Please check your connection and try again"
- CTA: "Retry" button
- Secondary: "View Downloaded" (if offline sermons exist)

---

### Search Screen

**Triggered by**: Tap search icon in header

**Layout**:
- Search bar (top, auto-focused keyboard)
  - Placeholder: "Search sermons, speakers, topics..."
  - Clear button (X) when text entered
  - Cancel button (right) → Returns to library

**Recent Searches** (if no query):
- "Recent" label
- List of last 5 searches (tap to re-search)
- "Clear All" link (right)

**Search Results** (as user types, debounced 300ms):
- Grouped sections:
  1. **Sermons** (top, max 5 results)
  2. **Speakers** (max 3 results)
  3. **Topics** (max 3 results)
- "See All Results" button if more than limits

**No Results**:
- Icon: 🔍 Magnifying glass
- Text: "No results for '[query]'"
- Suggestion: "Try different keywords"

---

### Filter Modal

**Triggered by**: Tap filter icon

**Modal Design** (bottom sheet, 70% screen height):

**Filters**:

1. **Speaker** (multi-select)
   - Search bar for speakers
   - Checkboxes for each speaker
   - "Select All" / "Clear All"

2. **Topic** (multi-select)
   - Tags: Prayer, Worship, Faith, Family, Youth, etc.
   - Pill-style checkboxes (blue when selected)

3. **Duration**
   - Slider: 0 - 120 minutes
   - Labels: "Any length" | "Short (<20m)" | "Medium (20-40m)" | "Long (>40m)"

4. **Date Range**
   - Presets: "This Week" | "This Month" | "This Year" | "All Time"
   - Custom date picker (calendar modal)

5. **Downloaded Only** (toggle switch)

**Footer**:
- "Clear Filters" (left, text button)
- "Apply" (right, primary button, shows count: "Apply (12 sermons)")

**Behavior**:
- Filters persist until cleared
- Active filter count badge on filter icon in main screen
- Applying filters closes modal, updates sermon list with fade transition

---

### Sermon Detail Screen

**Header**:
- Back button (top left)
- Share icon (top right) → Share sheet (FaithConnect feed, SMS, email)
- Download icon (top right) → Download sermon for offline

**Hero Section**:
- Full-width thumbnail image (16:9)
- Play button overlay (large, centered, 80px circle)
- Gradient overlay (dark bottom for text readability)
- Title (white, 24px bold, bottom left)
- Speaker name (white, 16px, below title)

**Metadata Bar** (below hero):
- Date published (gray, 14px)
- Duration (gray, 14px)
- View count (gray, 14px)
- Separator: "•"

**Action Buttons** (horizontal row):
- ❤️ Like (count) - Tap to like/unlike, animates heart fill
- 💬 Comments (count) - Scrolls to comments section
- 📥 Download - Shows progress bar when downloading
- ➕ Add to Playlist - Opens playlist selector modal

**Description** (expandable):
- First 3 lines visible
- "Read More" link → Expands full description
- Markdown support for formatting

**Tabs** (segmented control):
1. **Overview** (default)
2. **Comments**
3. **Recommended**

---

**Tab: Overview**
- Full description
- Scripture references (linked, opens Bible modal)
- Sermon notes (if available, downloadable PDF)
- Related topics (pill tags, tappable → Filter by topic)

**Tab: Comments**
- Comment input box (top):
  - User avatar (left)
  - Text input: "Share your thoughts..."
  - Post button (right, disabled until text entered)
- Comments list:
  - Avatar + name + timestamp
  - Comment text (expandable if >3 lines)
  - Like button (heart icon, count)
  - Reply button → Nested replies (indented)
- Sort options: "Newest" | "Most Liked"
- Pagination: Load 20 at a time, "Load More" button

**Tab: Recommended**
- Grid of 6 related sermons (same card design as library)
- "See All" button → Returns to library with topic filter applied

---

**Playback Controls** (sticky bottom bar when playing):
- Progress bar (seekable, shows current time / total time)
- Play/Pause button (center, large)
- 15s rewind | 15s forward buttons
- Playback speed (1x, 1.25x, 1.5x, 2x) - Tap to cycle
- Close button (X) - Stops playback, returns to detail view

**Resume Playback**:
- If user previously started sermon, show banner:
  - "Resume from 12:34" button (primary)
  - "Start Over" button (secondary)

---

**Download Behavior**:
- Tap download icon → Shows alert: "Download sermon for offline? (125 MB)"
  - "Download" | "Cancel"
- Progress indicator (circular, replaces download icon)
- When complete, icon changes to checkmark ✓
- Downloaded sermons have badge in library view

**Offline Access**:
- Downloaded sermons playable without internet
- Banner at top: "Offline Mode - Downloaded sermons only"

---

**Accessibility**:
- All buttons have labels for screen readers
- Transcript available (if provided) - "CC" button opens transcript modal
- High contrast mode support
- Dynamic font sizing (respects system settings)

---

**Microcopy Examples**:
- Like button: "Like this sermon" (before) → "You liked this" (after)
- Download: "Download for offline" → "Downloading..." → "Downloaded"
- Share: "Share this sermon"
- Comment placeholder: "Share how this sermon impacted you..."

---

## TAB 2: EVENTS 📅

### Main Screen: Events Hub

**Header**:
- Title: "Events" (left, bold, 24px)
- Add event icon (right, only for admins/leaders) → Create event form
- View toggle: Calendar icon | List icon

**View Toggle** (default: List):

**Calendar View**:
- Month calendar (standard grid layout)
- Dots under dates with events (color-coded by event type)
- Tap date → Shows events for that day in bottom sheet
- Swipe left/right to change months
- "Today" button (top right) → Jumps to current date

**List View**:
- Grouped by date sections:
  - "Today" (if applicable)
  - "Tomorrow" (if applicable)
  - "This Week"
  - "This Month"
  - "Upcoming"

**Event Card Design** (list view):
- Left accent bar (color-coded: Worship=gold, Youth=blue, Community=green, etc.)
- Event image thumbnail (top, 16:9, rounded corners)
- Title (bold, 18px, 2 lines max)
- Date & time (gray, 14px, with calendar icon)
- Location (gray, 14px, with pin icon, truncated)
- RSVP status badge (top right):
  - "Going" (green pill)
  - "Interested" (blue pill)
  - "Not Going" (gray pill)
  - Empty if not responded
- Attendee count (bottom): "24 people going" with avatar stack (max 3 faces)

**Tap behavior**: Opens Event Detail Screen

---

**Empty State**:
- Icon: 📅 Calendar illustration
- Headline: "No Upcoming Events"
- Body: "Check back soon for community gatherings"
- CTA: "Explore Sermons" button

**Loading State**:
- Skeleton event cards (3 visible)

**Error State**:
- Icon: ⚠️
- Headline: "Couldn't Load Events"
- Body: "Please check your connection"
- CTA: "Retry" button

---

### Event Detail Screen

**Header**:
- Back button (top left)
- Share icon (top right) → Share to FaithConnect feed, SMS, email
- Bookmark icon (top right) → Save event (filled when saved)

**Hero Image**:
- Full-width event image (16:9)
- Gradient overlay (bottom)
- Event title (white, 24px bold, bottom left)

**Metadata Bar**:
- 📅 Date & Time (e.g., "Sat, Jan 25 • 6:00 PM - 8:00 PM")
- 📍 Location (address, tappable → Opens map)
- 👥 Attendee count ("32 going, 15 interested")

**RSVP Buttons** (horizontal row, single-select):
- **Going** (green button, checkmark icon)
- **Interested** (blue outline button, star icon)
- **Can't Go** (gray outline button, X icon)

**Behavior**:
- Tap to select, button fills with color
- Haptic feedback on selection
- Updates attendee count immediately (optimistic)
- Syncs to FaithConnect API
- Shows toast: "You're going to [Event Name]!"

---

**Action Buttons** (below RSVP):
- **Add to Calendar** (outline button, calendar icon)
  - Opens native calendar app with pre-filled event
  - Includes location, time, description
- **Get Directions** (outline button, navigation icon)
  - Opens Apple Maps / Google Maps with location

---

**Tabs** (segmented control):
1. **Details** (default)
2. **Attendees**
3. **Discussion**

---

**Tab: Details**
- **Description** (expandable):
  - Full event description (markdown support)
  - "Read More" if >5 lines
- **What to Bring** (if applicable):
  - Bulleted list (e.g., "Bible, notebook, snacks")
- **Contact Info**:
  - Organizer name + avatar (tappable → Profile)
  - Email / Phone (tappable → Opens mail/phone app)
- **Event Type** (tag): Worship, Youth, Community Service, etc.

**Tab: Attendees**
- Filter tabs: "Going (32)" | "Interested (15)"
- List of users:
  - Avatar + name
  - Mutual connections: "Friends with Sarah +2"
  - Follow button (if not following)
- Search bar (top): "Find attendees..."

**Tab: Discussion**
- Comment section (same design as Sermon comments)
- Users can ask questions, share excitement
- Organizer can pin important messages (e.g., "Parking info")

---

**Share to FaithConnect Feed**:
- Tap share icon → Modal:
  - "Share to FaithConnect" (primary button)
  - Pre-filled post: "I'm going to [Event Name]! Join me 🙏"
  - Event card preview (attached)
  - Option to add personal message
  - "Post" button → Shares to user's feed

---

**Accessibility**:
- All buttons labeled for screen readers
- High contrast RSVP buttons
- Location address copyable for paste into other apps

**Microcopy**:
- RSVP confirmation: "You're going! We'll send you a reminder."
- Calendar add: "Event added to your calendar"
- Share success: "Shared to your FaithConnect feed"

---

## TAB 3: MUSIC 🎵

### Main Screen: Music Library

**Header**:
- Title: "Music" (left, bold, 24px)
- Search icon (right) → Search screen
- Filter icon (right) → Filter by genre, artist, mood

**Featured Section** (top, horizontal scroll):
- "Featured Playlists" label
- Cards (200x200px):
  - Album art
  - Playlist name (below)
  - Song count (gray, small)
- Examples: "Sunday Worship", "Prayer & Meditation", "Uplifting Praise"

**Your Playlists** (if user has created any):
- "Your Playlists" label
- Horizontal scroll of user-created playlists
- "+ Create Playlist" card (dashed border)

**All Songs** (default view):
- List view (single column):
  - Album art thumbnail (left, 60x60px, rounded 8px)
  - Song title (bold, 16px)
  - Artist name (gray, 14px, below title)
  - Duration (right, gray)
  - More menu (•••) → Add to playlist, download, share

**Tap behavior**: Plays song, shows full player

---

**Empty State**:
- Icon: 🎵 Musical note illustration
- Headline: "No Music Yet"
- Body: "Worship music coming soon"
- CTA: "Explore Sermons" button

**Loading State**:
- Skeleton list items (5 visible)

**Error State**:
- Icon: ⚠️
- Headline: "Couldn't Load Music"
- CTA: "Retry" button

---

### Full Music Player (Modal)

**Triggered by**: Tap song in library OR expand mini player

**Layout** (full-screen modal):

**Header**:
- Down arrow (top left) → Collapse to mini player
- More menu (•••, top right) → Share, add to playlist, download

**Album Art** (center, large):
- 300x300px, rounded corners 16px
- Subtle shadow
- Animated: Slow rotation when playing (optional)

**Song Info** (below art):
- Song title (center, bold, 20px)
- Artist name (center, gray, 16px)
- Album name (center, gray, 14px, italic)

**Progress Bar** (seekable):
- Current time (left, gray, 12px)
- Total time (right, gray, 12px)
- Scrubber (draggable, gold accent)

**Playback Controls** (center, large buttons):
- Shuffle (left, toggle on/off, gold when active)
- Previous track (15s rewind if no previous)
- Play/Pause (center, 80px circle, primary action)
- Next track
- Repeat (right, toggle: off/one/all, gold when active)

**Secondary Actions** (bottom):
- ❤️ Like (tap to favorite)
- 📝 Lyrics button → Opens lyrics modal
- ➕ Add to Playlist
- 📥 Download (shows progress when downloading)

---

### Lyrics Modal

**Triggered by**: Tap lyrics button in player

**Layout** (bottom sheet, 80% screen height):
- Song title + artist (top, bold)
- Scrollable lyrics (center-aligned, 16px, line height 1.8)
- Auto-scroll synced with playback (if timed lyrics available)
- Current line highlighted (gold background)
- Close button (top right)

**No Lyrics**:
- Icon: 📝
- Text: "Lyrics not available for this song"

---

### Create Playlist Flow

**Triggered by**: Tap "+ Create Playlist" card

**Modal** (center, 70% screen width):
- Title: "New Playlist"
- Playlist name input (placeholder: "My Playlist")
- Description input (optional, placeholder: "Add a description...")
- Privacy toggle: "Public" | "Private"
- "Create" button (disabled until name entered)
- "Cancel" button

**After creation**:
- Modal closes
- Toast: "Playlist created!"
- Opens empty playlist screen with "Add Songs" button

---

### Playlist Detail Screen

**Header**:
- Back button (top left)
- Edit icon (top right, only for user's playlists) → Edit name/description
- Share icon (top right)

**Playlist Header**:
- Playlist cover (mosaic of first 4 album arts, or custom image)
- Playlist name (bold, 24px)
- Creator name (gray, 14px)
- Song count + total duration (gray, 14px)

**Action Buttons**:
- **Play All** (primary button, large, green)
- **Shuffle** (secondary button, outline)
- **Download All** (icon button)

**Song List**:
- Same design as All Songs list
- Drag handle (left, only for user's playlists) → Reorder songs
- Swipe left to delete (only for user's playlists)

**Empty Playlist**:
- Icon: 🎵
- Text: "No songs in this playlist yet"
- CTA: "Add Songs" → Opens song selector

---

### Mini Player (Persistent)

**Location**: Above bottom tab bar (all tabs except Music)

**Collapsed State** (60px height):
- Album art (left, 48x48px, rounded)
- Song title (center, bold, 14px, truncated)
- Artist (center, gray, 12px, truncated)
- Play/Pause button (right, 40px)
- Tap anywhere → Expands to full player

**Behavior**:
- Slides up when song starts playing
- Persists across tab switches
- Swipe down to dismiss (stops playback, confirmation alert)

---

**Background Audio**:
- Music continues playing when app in background
- Lock screen controls (iOS/Android native)
- Notification with playback controls

**Accessibility**:
- All buttons labeled
- Lyrics readable by screen readers
- Playback speed control (in more menu): 0.75x, 1x, 1.25x

**Microcopy**:
- Download: "Download for offline" → "Downloaded ✓"
- Like: "Like this song" → "Liked ❤️"
- Playlist add: "Added to [Playlist Name]"

---

## TAB 4: PRAYER 🙏

### Main Screen: Prayer Feed

**Header**:
- Title: "Prayer Requests" (left, bold, 24px)
- Filter icon (right) → Filter by category, date
- "+ New Prayer" button (top right, gold, floating action button)

**Filter Tabs** (horizontal scroll, below header):
- "All" (default)
- "My Prayers"
- "Praying For" (prayers user has prayed for)
- "Answered" (marked as answered)
- Custom groups: "Youth", "Family", "Healing", etc.

**Prayer Feed** (vertical scroll):

**Prayer Card Design**:
- User avatar (top left, 48px)
- User name (bold, 16px) + timestamp (gray, 12px, "2h ago")
- Prayer category tag (top right, small pill: "Healing", "Guidance", etc.)
- Prayer text (16px, line height 1.6, expandable if >4 lines)
- Image (if attached, full-width, rounded corners)
- Action bar (bottom):
  - 🙏 **Pray** button (primary):
    - Shows count: "12 people praying"
    - Tap to pray → Button fills gold, count increments
    - Haptic feedback + subtle animation (hands fold)
  - 💬 **Comment** (count) → Opens comment modal
  - ➕ **More menu** (•••) → Share, report, save

**Real-Time Updates**:
- New prayers appear at top with slide-down animation
- Toast notification: "New prayer from Sarah" (tap to scroll to it)
- Badge on Prayer tab icon when new prayers arrive
- Socket.IO connection indicator (small dot, top right):
  - Green: Connected
  - Gray: Disconnected (with retry button)

---

**Empty State**:
- Icon: 🙏 Praying hands illustration
- Headline: "No Prayer Requests Yet"
- Body: "Be the first to share a prayer need"
- CTA: "Share a Prayer" button

**Loading State**:
- Skeleton prayer cards (3 visible)

**Error State**:
- Icon: ⚠️
- Headline: "Couldn't Load Prayers"
- CTA: "Retry" button

---

### Submit Prayer Request Screen

**Triggered by**: Tap "+ New Prayer" button

**Layout** (full-screen modal):

**Header**:
- "New Prayer Request" title (center, bold)
- Cancel button (top left)
- Post button (top right, disabled until text entered)

**Form**:
1. **Prayer Text** (multiline input):
   - Placeholder: "Share your prayer request..."
   - Character limit: 500 (counter shows when >400)
   - Auto-focus keyboard

2. **Category** (dropdown):
   - Options: Healing, Guidance, Thanksgiving, Family, Financial, Other
   - Default: "General"

3. **Privacy** (toggle):
   - "Public" (default) - Visible to all community
   - "Private" - Only visible to prayer group leaders
   - Help text: "Private prayers are seen only by designated prayer ministers"

4. **Add Image** (optional):
   - Camera icon button
   - Opens camera/photo library
   - Preview thumbnail (removable)

5. **Prayer Group** (optional, multi-select):
   - Checkboxes: "Youth Group", "Women's Ministry", "Healing Circle"
   - Help text: "Share with specific groups"

**Footer**:
- "Post Prayer Request" button (primary, large)

**Behavior**:
- Tap Post → Shows loading spinner
- On success:
  - Modal closes
  - Returns to feed
  - New prayer appears at top (highlighted briefly)
  - Toast: "Prayer request shared 🙏"
  - Socket.IO broadcasts to all users
- On error:
  - Alert: "Couldn't post prayer. Try again?"

---

### Prayer Detail Screen

**Triggered by**: Tap prayer card in feed

**Header**:
- Back button (top left)
- More menu (•••, top right) → Share, report, delete (if user's prayer)

**Prayer Content**:
- User avatar + name + timestamp (top)
- Category tag
- Full prayer text (no truncation)
- Image (if attached, full-width)

**Prayer Stats**:
- "🙏 24 people are praying for this"
- "💬 5 comments"

**Pray Button** (large, centered):
- "I'm Praying" (if not prayed yet)
- "Praying ✓" (if already prayed, gold background)
- Tap to toggle

**Comments Section**:
- Input box (top):
  - User avatar (left)
  - Text input: "Send encouragement..."
  - Post button (right)
- Comments list:
  - Avatar + name + timestamp
  - Comment text
  - Like button (heart, count)
- Sort: "Newest" | "Most Liked"

**Mark as Answered** (only for prayer author):
- Button: "Mark as Answered"
- Opens modal:
  - "How was this prayer answered?" (text input)
  - "Share Testimony" button
- On submit:
  - Prayer card gets "Answered ✅" badge
  - Testimony appears in comments
  - Notification sent to all who prayed: "Sarah's prayer was answered!"

---

### Prayer Groups Screen

**Triggered by**: Tap "Groups" in filter tabs

**Layout**:
- List of prayer groups user belongs to
- Group card:
  - Group name (bold, 18px)
  - Member count (gray, 14px)
  - Recent prayer count (gray, 14px)
  - "View Prayers" button

**Join a Group**:
- "+ Join Group" button (top)
- Opens group directory:
  - Search bar
  - List of available groups
  - "Request to Join" button (requires approval)

---

**Real-Time UX (Socket.IO)**:

**New Prayer Notification**:
- Toast appears at top: "New prayer from Marcus" (3s duration)
- Tap toast → Scrolls to new prayer
- If user at top of feed, prayer slides in automatically
- If user scrolled down, show "New prayers available" banner (tap to scroll to top)

**Prayer Count Updates**:
- When someone prays, count updates in real-time (no refresh needed)
- Smooth number increment animation

**Connection Status**:
- If disconnected, show banner: "Reconnecting to prayer feed..."
- When reconnected: "Connected ✓" (auto-dismiss after 2s)

---

**Accessibility**:
- Prayer text readable by screen readers
- High contrast pray button
- Alternative text for images
- Font scaling support

**Microcopy**:
- Pray button: "Pray for this request" → "You're praying for this"
- Comment placeholder: "Send words of encouragement..."
- Mark answered: "Share how God answered this prayer"
- Report: "Report inappropriate content"

---

## TAB 5: PROFILE 👤

### Main Screen: User Profile

**Header**:
- Back button (top left, only if viewing another user's profile)
- Settings icon (top right, only for own profile) → Settings screen
- More menu (•••, top right, for other users) → Report, block

**Profile Header**:
- Cover photo (optional, 16:9, default gradient)
- Profile photo (center, 120px circle, overlaps cover)
- Edit button (bottom right of photo, only for own profile) → Photo picker
- Name (center, bold, 24px)
- Bio (center, gray, 14px, 2 lines max, expandable)
- Location (center, gray, 12px, with pin icon)

**Stats Bar** (horizontal, below header):
- **Followers** (count, tappable → Followers list)
- **Following** (count, tappable → Following list)
- **Prayers** (count of prayers posted)
- Separator: "|"

**Action Buttons** (below stats):

**For Own Profile**:
- "Edit Profile" (primary button, outline)

**For Other Users**:
- "Follow" / "Following" (toggle button, primary)
- "Message" (secondary button, outline) → Opens chat

---

**Tabs** (segmented control):
1. **Activity** (default)
2. **Saved**
3. **About**

---

**Tab: Activity**

**Activity Timeline** (vertical feed):

**Activity Types**:
1. **Prayer Posted**:
   - Icon: 🙏
   - Text: "Posted a prayer request"
   - Timestamp: "2 days ago"
   - Prayer preview card (truncated, tap to view full)

2. **Sermon Liked**:
   - Icon: ❤️
   - Text: "Liked a sermon"
   - Sermon card preview (thumbnail + title)

3. **Event RSVP**:
   - Icon: 📅
   - Text: "Going to Youth Night"
   - Event card preview

4. **Comment**:
   - Icon: 💬
   - Text: "Commented on [Sermon/Prayer]"
   - Comment preview

**Privacy**:
- User can hide activity in settings
- Default: Public (visible to followers)

**Empty State**:
- Icon: 📊
- Text: "No activity yet"

---

**Tab: Saved**

**Saved Content** (grouped by type):

**Sections** (collapsible):
1. **Saved Sermons** (count)
   - Grid of sermon cards (same design as Sermons tab)
   - Tap to play

2. **Saved Music** (count)
   - List of saved songs
   - Tap to play

3. **Saved Prayers** (count)
   - List of prayer cards
   - Tap to view detail

4. **Saved Events** (count)
   - List of event cards
   - Tap to view detail

**Empty State** (per section):
- Icon: 🔖
- Text: "No saved [content type] yet"
- CTA: "Explore [content type]" → Navigates to relevant tab

---

**Tab: About**

**User Info**:
- **Member Since**: "Joined January 2026"
- **Church**: "[Church Name]" (linked, opens church profile if available)
- **Interests**: Pill tags (e.g., "Worship", "Prayer", "Youth Ministry")
- **Contact**: Email (if public, tappable → Opens mail app)

**Badges** (if applicable):
- "Prayer Warrior" (prayed for 100+ requests)
- "Sermon Listener" (listened to 50+ sermons)
- "Community Builder" (invited 10+ friends)
- Custom church badges

**Edit About** (only for own profile):
- "Edit" button → Opens edit form

---

### Edit Profile Screen

**Triggered by**: Tap "Edit Profile" button

**Layout** (full-screen):

**Header**:
- "Edit Profile" title (center)
- Cancel button (top left)
- Save button (top right, disabled until changes made)

**Form**:
1. **Profile Photo**:
   - Current photo (120px circle)
   - "Change Photo" button → Camera/photo library
   - "Remove Photo" option

2. **Cover Photo**:
   - Current cover (thumbnail)
   - "Change Cover" button

3. **Name** (text input, required)

4. **Bio** (multiline, 150 char limit)

5. **Location** (text input)

6. **Church** (searchable dropdown)

7. **Interests** (multi-select tags)

8. **Privacy Settings**:
   - "Profile Visibility" (Public / Followers Only / Private)
   - "Show Activity" (toggle)
   - "Show Email" (toggle)

**Footer**:
- "Save Changes" button (primary, large)

**Behavior**:
- Tap Save → Shows loading spinner
- On success:
  - Returns to profile
  - Toast: "Profile updated"
  - Syncs to Firebase + FaithConnect API
- On error:
  - Alert: "Couldn't save changes. Try again?"

---

### Settings Screen

**Triggered by**: Tap settings icon in profile header

**Layout** (grouped list):

**Account Section**:
- **Edit Profile** → Edit Profile Screen
- **Change Password** → Change Password Screen
- **Email Preferences** → Email Settings Screen
- **Privacy** → Privacy Settings Screen

**Notifications Section**:
- **Push Notifications** (toggle, master switch)
- **Prayer Requests** (toggle)
- **Event Reminders** (toggle)
- **Comments & Likes** (toggle)
- **Messages** (toggle)

**Content Section**:
- **Downloaded Content** → Shows list of offline sermons/music
  - Storage used: "1.2 GB"
  - "Manage Downloads" → Delete individual items
  - "Clear All Downloads" (destructive action, confirmation alert)

**App Section**:
- **About FaithConnect** → App info, version, credits
- **Help & Support** → FAQ, contact support
- **Terms of Service** (external link)
- **Privacy Policy** (external link)

**Danger Zone**:
- **Logout** (red text) → Confirmation alert: "Are you sure you want to logout?"
  - "Logout" | "Cancel"
  - On logout: Clears tokens, returns to login screen
- **Delete Account** (red text) → Confirmation flow:
  - Alert: "This will permanently delete your account and all data. This cannot be undone."
  - Requires password re-entry
  - "Delete My Account" | "Cancel"

---

### Followers / Following Lists

**Triggered by**: Tap Followers or Following count in profile

**Layout**:

**Header**:
- Back button (top left)
- Title: "Followers" or "Following"
- Search bar (top): "Search people..."

**User List**:
- User card:
  - Avatar (left, 48px)
  - Name (bold, 16px)
  - Bio (gray, 14px, 1 line, truncated)
  - Follow/Following button (right)
    - "Follow" (blue outline) → Tap to follow
    - "Following" (blue filled) → Tap to unfollow (confirmation)
- Tap card → Opens user's profile

**Empty State**:
- Icon: 👥
- Text: "No followers yet" / "Not following anyone yet"

---

**Accessibility**:
- All buttons labeled
- Profile photo has alt text
- High contrast buttons
- Font scaling support

**Microcopy**:
- Follow button: "Follow" → "Following ✓"
- Save changes: "Saving..." → "Saved ✓"
- Logout confirmation: "You'll need to login again to access your account"
- Delete account: "This action cannot be undone"

---

## 6. Notifications UX

### Push Notification Types

**1. New Prayer Request**
- **Title**: "New Prayer Request"
- **Body**: "Sarah shared: 'Please pray for my family...'"
- **Icon**: 🙏
- **Tap Action**: Opens Prayer tab → Scrolls to Sarah's prayer → Highlights card
- **Sound**: Gentle chime

**2. Prayer Answered**
- **Title**: "Prayer Answered! 🎉"
- **Body**: "Marcus marked their prayer as answered"
- **Tap Action**: Opens prayer detail → Scrolls to testimony
- **Sound**: Uplifting tone

**3. Event Reminder**
- **Title**: "Event Tomorrow"
- **Body**: "Youth Night starts at 6:00 PM"
- **Icon**: 📅
- **Tap Action**: Opens event detail
- **Sound**: Standard notification
- **Timing**: 24 hours before, 1 hour before

**4. New Comment/Like**
- **Title**: "Sarah liked your prayer"
- **Body**: "Sarah is praying for you"
- **Icon**: ❤️
- **Tap Action**: Opens prayer detail → Scrolls to comments
- **Sound**: Subtle pop

**5. New Message**
- **Title**: "Message from Marcus"
- **Body**: "Hey, how are you doing?"
- **Icon**: 💬
- **Tap Action**: Opens chat with Marcus
- **Sound**: Message tone
- **Badge**: Unread count on Profile tab

**6. New Sermon**
- **Title**: "New Sermon Available"
- **Body**: "'Finding Peace' by Pastor John"
- **Icon**: 📖
- **Tap Action**: Opens sermon detail
- **Sound**: Gentle chime

---

### Notification Settings

**Granular Control** (in Settings → Notifications):
- Master toggle (disables all)
- Per-type toggles (Prayer, Events, Comments, Messages, Sermons)
- Quiet Hours: "Do Not Disturb" schedule (e.g., 10 PM - 7 AM)
- Sound preferences: "Default" | "Gentle" | "Silent"

---

### In-App Notifications

**Toast Notifications** (appear at top, 3s duration):
- "New prayer from Sarah" (tap to view)
- "You're now following Marcus"
- "Sermon downloaded"
- "Prayer request shared"

**Badge Indicators**:
- Red dot on tab icons (Prayer, Profile) for new content
- Number badge for unread messages

---

## 7. Offline UX

### Offline Behavior

**Offline Detection**:
- Banner appears at top (gray background, white text):
  - "You're offline. Some features are limited."
  - Dismissible (X button)
  - Reappears if user tries to access online-only feature

**Offline-Available Content**:
1. **Downloaded Sermons**:
   - Visible in Sermons tab with "Downloaded ✓" badge
   - Playable without internet
   - Filter: "Downloaded Only" toggle in filter modal

2. **Downloaded Music**:
   - Visible in Music tab with download badge
   - Playable without internet

3. **Cached Data**:
   - Previously viewed prayers (read-only)
   - Previously viewed events (read-only)
   - User profile (read-only)

**Offline-Disabled Features**:
- Posting prayers (shows alert: "Connect to internet to share prayers")
- Commenting (shows alert: "Connect to internet to comment")
- RSVP to events (shows alert: "Connect to internet to RSVP")
- Following users (shows alert: "Connect to internet to follow")
- Streaming non-downloaded content

---

### Download Management UI

**Location**: Settings → Downloaded Content

**Layout**:
- **Storage Used**: "1.2 GB of 5 GB available"
- Progress bar (visual indicator)

**Downloaded Items** (grouped by type):

**Sermons** (expandable section):
- List of downloaded sermons
- Each item shows:
  - Thumbnail + title
  - File size (e.g., "125 MB")
  - Download date
  - Delete button (swipe left or trash icon)

**Music** (expandable section):
- List of downloaded songs
- Each item shows:
  - Album art + title + artist
  - File size
  - Delete button

**Actions**:
- "Clear All Downloads" (destructive button, bottom)
  - Confirmation alert: "Delete all downloaded content? (1.2 GB)"
  - "Delete" | "Cancel"

---

### Download Progress UI

**During Download**:
- Circular progress indicator (replaces download icon)
- Percentage text (e.g., "45%")
- Cancel button (X) → Stops download, removes partial file

**Download Complete**:
- Icon changes to checkmark ✓
- Toast: "Sermon downloaded"
- Item appears in Downloaded Content list

**Download Failed**:
- Icon changes to alert ⚠️
- Toast: "Download failed. Try again?"
- Retry button

---

### Offline Mode Banner

**Persistent Banner** (top of screen, collapsible):
- "Offline Mode - Showing downloaded content only"
- Tap to expand:
  - "You're offline. Connect to internet for full access."
  - "View Downloaded Content" button → Filters to offline content
- Dismiss button (X) → Hides until next offline session

---

## 8. Trust + Safety UX

### Reporting Content

**Report Button Location**:
- More menu (•••) on prayers, comments, profiles

**Report Flow**:
1. Tap "Report" → Opens modal
2. **Select Reason** (radio buttons):
   - Inappropriate content
   - Spam
   - Harassment
   - False information
   - Other (text input)
3. **Additional Details** (optional text area):
   - "Help us understand the issue..."
4. **Submit Report** button

**After Submission**:
- Modal closes
- Toast: "Report submitted. Thank you for keeping our community safe."
- Content hidden from user's feed (optional: "Hide this post")
- Moderation team notified

---

### Blocking Users

**Block Button Location**:
- More menu (•••) on user profiles

**Block Flow**:
1. Tap "Block" → Confirmation alert:
   - "Block [User Name]?"
   - "They won't be able to see your profile or contact you."
   - "Block" | "Cancel"
2. On confirm:
   - User blocked
   - Toast: "[User Name] blocked"
   - User's content hidden from feed
   - User cannot message or follow

**Unblock**:
- Settings → Privacy → Blocked Users
- List of blocked users
- Tap "Unblock" → Confirmation alert

---

### Safe Community Language

**Community Guidelines** (linked in Settings):
- "FaithConnect is a place of encouragement and support"
- "Be respectful and kind"
- "No hate speech, harassment, or inappropriate content"
- "Protect privacy - don't share personal info of others"
- "Report concerns to keep our community safe"

**In-App Reminders**:
- When posting prayer: "Remember to be respectful and supportive 🙏"
- When commenting: "Share words of encouragement"

---

### Prayer Moderation Guidelines

**Auto-Moderation** (basic):
- Flagged keywords trigger review (profanity, hate speech)
- Prayers with flags held for manual review
- User notified: "Your prayer is being reviewed and will appear shortly"

**Manual Moderation**:
- Prayer leaders/admins can review flagged content
- Actions: Approve, Edit, Remove
- User notified of decision

**Private Prayers**:
- Only visible to designated prayer ministers
- Ministers verified by church leadership
- Ministers agree to confidentiality policy

---

## 9. Performance UX Guidelines

### Loading Strategies

**Skeleton Loaders**:
- Use for initial content load
- Match layout of actual content (cards, lists)
- Pulsing animation (gray to light gray)
- Show for minimum 300ms (avoid flash)

**Pagination**:
- Load 20 items initially
- Load next 20 when user scrolls to bottom 10% of list
- "Loading more..." indicator at bottom
- Infinite scroll (no "Load More" button)

**Prefetching**:
- Prefetch next 5 sermon thumbnails when user scrolls
- Prefetch event images when calendar month changes
- Prefetch user avatars in prayer feed

---

### Image Optimization

**Lazy Loading**:
- Images load only when visible in viewport
- Placeholder: Blurred low-res version OR solid color

**Caching**:
- Use Expo Image for automatic caching
- Cache duration: 7 days
- Clear cache option in Settings

**Responsive Images**:
- Serve appropriate resolution based on device
- Thumbnail sizes: 60x60, 120x120, 300x300
- Full images: 800px max width

---

### Background Audio Reliability

**Music Player**:
- Audio continues when app backgrounded
- Lock screen controls always available
- Handles interruptions (phone calls, alarms):
  - Pauses audio
  - Resumes after interruption ends (if user was playing)

**Sermon Playback**:
- Same behavior as music
- Saves playback position every 5 seconds
- Resumes from saved position on app relaunch

---

### Optimistic Updates

**Social Actions** (like, pray, follow):
- Update UI immediately (don't wait for API)
- Show loading state briefly (spinner on button)
- If API fails, revert UI + show error toast

**Example - Praying for Request**:
1. User taps "Pray" button
2. Button immediately changes to "Praying ✓" (gold)
3. Count increments by 1
4. API request sent in background
5. If success: No change (already updated)
6. If failure: Revert button + count, show toast: "Couldn't record prayer. Try again?"

---

## 10. Final Deliverable - Complete Screen List

### Authentication Stack
1. **WelcomeSplashScreen** - Initial app launch
2. **OnboardingCarouselScreen** - Value proposition slides
3. **AuthOptionsScreen** - Login/signup options
4. **SignUpScreen** - Email/password registration
5. **LoginScreen** - Email/password login
6. **PhoneLoginScreen** - Phone number input
7. **OTPVerificationScreen** - OTP code entry
8. **ForgotPasswordScreen** - Password reset
9. **PermissionsScreen** - Notification/media permissions
10. **ProfileSetupScreen** - Initial profile creation

---

### Sermons Stack
11. **SermonsLibraryScreen** - Main sermon list (grid/list view)
12. **SermonSearchScreen** - Search sermons
13. **SermonFilterModal** - Filter options (modal)
14. **SermonDetailScreen** - Sermon playback + details
15. **SermonCommentsModal** - Comments section (modal)
16. **SermonTranscriptModal** - Sermon transcript (modal)

---

### Events Stack
17. **EventsHubScreen** - Events list/calendar view
18. **EventDetailScreen** - Event details + RSVP
19. **EventAttendeesScreen** - List of attendees
20. **EventDiscussionScreen** - Event comments
21. **CreateEventScreen** - Create new event (admin only)

---

### Music Stack
22. **MusicLibraryScreen** - All songs + playlists
23. **MusicSearchScreen** - Search music
24. **PlaylistDetailScreen** - Playlist songs
25. **CreatePlaylistModal** - New playlist form (modal)
26. **FullMusicPlayerModal** - Full-screen player (modal)
27. **LyricsModal** - Song lyrics (modal)
28. **AddToPlaylistModal** - Playlist selector (modal)

---

### Prayer Stack
29. **PrayerFeedScreen** - Main prayer request feed
30. **SubmitPrayerScreen** - New prayer request form
31. **PrayerDetailScreen** - Prayer details + comments
32. **PrayerGroupsScreen** - List of prayer groups
33. **PrayerGroupDetailScreen** - Group prayers
34. **JoinGroupScreen** - Group directory

---

### Profile Stack
35. **ProfileScreen** - User profile (own or others)
36. **EditProfileScreen** - Edit profile form
37. **SettingsScreen** - App settings
38. **NotificationSettingsScreen** - Notification preferences
39. **PrivacySettingsScreen** - Privacy controls
40. **DownloadedContentScreen** - Manage offline content
41. **FollowersListScreen** - List of followers
42. **FollowingListScreen** - List of following
43. **ChangePasswordScreen** - Password change form
44. **AboutScreen** - App info
45. **HelpSupportScreen** - FAQ + contact
46. **BlockedUsersScreen** - Manage blocked users

---

### Global Modals (Accessible from Multiple Stacks)
47. **ShareModal** - Share content options
48. **ReportModal** - Report content form
49. **ConfirmationAlert** - Generic confirmation dialog
50. **ImageViewerModal** - Full-screen image viewer
51. **VideoPlayerModal** - Full-screen video player
52. **BibleReferenceModal** - Scripture viewer
53. **MapModal** - Event location map
54. **CalendarPickerModal** - Date selection

---

### Global Components (Reusable UI Elements)

**Navigation**:
- `BottomTabNavigator` - Main tab bar
- `StackNavigator` - Stack navigation wrapper
- `CustomHeader` - Reusable header component

**Cards**:
- `SermonCard` - Sermon list item
- `EventCard` - Event list item
- `PrayerCard` - Prayer request card
- `MusicCard` - Song/album card
- `UserCard` - User profile card

**Buttons**:
- `PrimaryButton` - Main CTA button
- `SecondaryButton` - Outline button
- `IconButton` - Icon-only button
- `PrayButton` - Special prayer button with animation
- `RSVPButton` - Event RSVP button group

**Media**:
- `MiniPlayer` - Persistent music player
- `AudioPlayer` - Audio playback controls
- `VideoPlayer` - Video playback controls
- `ProgressBar` - Seekable progress bar

**Forms**:
- `TextInput` - Styled text input
- `TextArea` - Multiline text input
- `Dropdown` - Select dropdown
- `Checkbox` - Checkbox input
- `Toggle` - Switch toggle
- `TagSelector` - Multi-select tags

**Feedback**:
- `Toast` - Temporary notification
- `Banner` - Persistent banner (offline, etc.)
- `SkeletonLoader` - Loading placeholder
- `EmptyState` - No content placeholder
- `ErrorState` - Error message display

**Social**:
- `CommentSection` - Comments list + input
- `LikeButton` - Like/unlike button
- `FollowButton` - Follow/unfollow button
- `ShareButton` - Share action button

**Utility**:
- `Avatar` - User profile image
- `Badge` - Notification badge
- `Pill` - Tag/category pill
- `Divider` - Section separator
- `SearchBar` - Search input
- `FilterBar` - Horizontal filter tabs

---

## Integration Architecture Summary

### Dual Authentication System
```
User Login
  ↓
Firebase Auth (Email/Phone)
  ↓
Get Firebase ID Token
  ↓
Exchange for FaithConnect JWT
  ↓
Store Both Tokens (Expo SecureStore)
  ↓
Use Firebase for: Media, Storage, User Profiles
Use FaithConnect for: Social, Prayers, Comments, Likes
```

### Data Flow Examples

**Sermon Playback**:
- Source: Firebase Storage
- Metadata: Firestore
- Likes/Comments: FaithConnect API

**Prayer Requests**:
- Source: FaithConnect API
- Real-time: Socket.IO
- Offline cache: AsyncStorage

**Events**:
- Source: Firestore
- RSVPs: FaithConnect API (synced to Firestore count)

**User Profile**:
- Auth: Firebase Auth
- Social stats: FaithConnect API
- Merged display in ProfileScreen

---

## Design System Tokens

### Colors
- **Primary Blue**: `#1A365D`
- **Gold Accent**: `#D4AF37`
- **White**: `#F7FAFC`
- **Light Gray**: `#E2E8F0`
- **Dark Gray**: `#4A5568`
- **Success Green**: `#38A169`
- **Error Red**: `#E53E3E`
- **Warning Orange**: `#DD6B20`

### Typography
- **Headings**: SF Pro Display (iOS) / Roboto (Android) - Bold
- **Body**: SF Pro Text (iOS) / Roboto (Android) - Regular
- **Sizes**: 12px, 14px, 16px, 18px, 20px, 24px

### Spacing
- **XS**: 4px
- **SM**: 8px
- **MD**: 16px
- **LG**: 24px
- **XL**: 32px

### Border Radius
- **Small**: 8px (buttons, inputs)
- **Medium**: 12px (cards)
- **Large**: 16px (modals)
- **Circle**: 50% (avatars)

### Shadows
- **Card**: `0px 2px 8px rgba(0,0,0,0.1)`
- **Modal**: `0px 4px 16px rgba(0,0,0,0.2)`
- **Button**: `0px 1px 4px rgba(0,0,0,0.15)`

---

## Accessibility Standards

- **WCAG 2.1 AA Compliance**
- **Minimum touch target**: 44x44px
- **Color contrast ratio**: 4.5:1 (text), 3:1 (UI elements)
- **Screen reader support**: All interactive elements labeled
- **Dynamic font sizing**: Respects system text size settings
- **Keyboard navigation**: Full support for external keyboards
- **Reduced motion**: Respects system preference, disables animations

---

## Performance Targets

- **App launch**: <2 seconds (cold start)
- **Tab switch**: <100ms
- **Screen transition**: <300ms
- **API response**: <500ms (with loading states)
- **Image load**: <1 second (with lazy loading)
- **Audio playback start**: <500ms
- **Offline mode**: Instant (cached data)

---

**END OF UX BLUEPRINT**

This document serves as the complete user experience specification for FaithConnect. All screens, interactions, microcopy, and behaviors are defined to ensure a cohesive, spiritual, and user-friendly mobile application.
