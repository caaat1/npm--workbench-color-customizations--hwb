import type { Hwb } from '../../../hwb/class.ts';
export type WorkbenchColorCustomizationsInit = {
    /**
     * An extra border around active elements to separate them from others for
     * greater contrast.
     */
    readonly contrastActiveBorder?: Hwb;
    /**
     * An extra border around elements to separate them from others for greater
     * contrast.
     */
    readonly contrastBorder?: Hwb;
    /**
     * Foreground color for description text providing additional information, for
     * example for a label.
     */
    readonly descriptionForeground?: Hwb;
    /**
     * Overall foreground for disabled elements. This color is only used if not
     * overridden by a component.
     */
    readonly disabledForeground?: Hwb;
    /**
     * Overall foreground color for error messages. This color is only used if not
     * overridden by a component.
     */
    readonly errorForeground?: Hwb;
    /**
     * Overall border color for focused elements. This color is only used if not
     * overridden by a component.
     */
    readonly focusBorder?: Hwb;
    /**
     * Overall foreground color. This color is only used if not overridden by a
     * component.
     */
    readonly foreground?: Hwb;
    /**
     * Highest-contrast foreground color, intended for text or icons that need
     * maximum legibility across various backgrounds. This color is only used if
     * not overridden by a component.
     */
    readonly strongForeground?: Hwb;
    readonly actionBar?: {
        /**
         * Background color for toggled action items in action bar.
         */
        readonly toggledBackground?: Hwb;
    };
    readonly activeSessionView?: {
        /**
         * Background color of an active session view in the agent sessions window.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of an active session view in the agent sessions window.
         */
        readonly foreground?: Hwb;
    };
    readonly activityBar?: {
        /**
         * Activity bar background color for the active item. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly activeBackground?: Hwb;
        /**
         * Activity bar border color for the active item. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly activeBorder?: Hwb;
        /**
         * Activity bar focus border color for the active item. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly activeFocusBorder?: Hwb;
        /**
         * Activity bar background color. The activity bar is showing on the far
         * left or right and allows to switch between views of the side bar.
         */
        readonly background?: Hwb;
        /**
         * Activity bar border color separating to the side bar. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly border?: Hwb;
        /**
         * Drag and drop feedback color for the activity bar items. The activity bar
         * is showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly dropBorder?: Hwb;
        /**
         * Activity bar item foreground color when it is active. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly foreground?: Hwb;
        /**
         * Activity bar item foreground color when it is inactive. The activity bar
         * is showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        readonly inactiveForeground?: Hwb;
    };
    readonly activityBarBadge?: {
        /**
         * Activity notification badge background color. The activity bar is showing
         * on the far left or right and allows to switch between views of the side
         * bar.
         */
        readonly background?: Hwb;
        /**
         * Activity notification badge foreground color. The activity bar is showing
         * on the far left or right and allows to switch between views of the side
         * bar.
         */
        readonly foreground?: Hwb;
    };
    readonly activityBarTop?: {
        /**
         * Background color for the active item in the Activity bar when it is on
         * top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        readonly activeBackground?: Hwb;
        /**
         * Focus border color for the active item in the Activity bar when it is on
         * top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        readonly activeBorder?: Hwb;
        /**
         * Background color of the activity bar when set to top / bottom.
         */
        readonly background?: Hwb;
        /**
         * Drag and drop feedback color for the items in the Activity bar when it is
         * on top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        readonly dropBorder?: Hwb;
        /**
         * Active foreground color of the item in the Activity bar when it is on top
         * / bottom. The activity allows to switch between views of the side bar.
         */
        readonly foreground?: Hwb;
        /**
         * Inactive foreground color of the item in the Activity bar when it is on
         * top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        readonly inactiveForeground?: Hwb;
    };
    readonly activityErrorBadge?: {
        /**
         * Background color of the error activity badge.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of the error activity badge.
         */
        readonly foreground?: Hwb;
    };
    readonly activityWarningBadge?: {
        /**
         * Background color of the warning activity badge.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of the warning activity badge.
         */
        readonly foreground?: Hwb;
    };
    readonly agentFeedbackEditorWidget?: {
        /**
         * Background color of the agent feedback widget shown in the editor.
         */
        readonly background?: Hwb;
        /**
         * Border color of the agent feedback widget shown in the editor.
         */
        readonly border?: Hwb;
    };
    readonly agentFeedbackInputWidget?: {
        /**
         * Border color of the agent feedback input widget shown in the editor.
         */
        readonly border?: Hwb;
    };
    readonly agents?: {
        /**
         * Background color of the agent sessions window shell and gradient base.
         */
        readonly background?: Hwb;
    };
    readonly agentsActivityBar?: {
        /**
         * Background color of the docked Session Activity Bar in the Agents window.
         */
        readonly background?: Hwb;
        /**
         * Border color of the docked Session Activity Bar in the Agents window.
         */
        readonly border?: Hwb;
    };
    readonly agentsBadge?: {
        /**
         * Background color of badges in the agent sessions window.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of badges in the agent sessions window.
         */
        readonly foreground?: Hwb;
    };
    readonly agentsBottomPanel?: {
        /**
         * Border color of the bottom panel in the agent sessions window.
         */
        readonly border?: Hwb;
    };
    readonly agentsCard?: {
        /**
         * Border color of the floating content card (sessions grid and custom view
         * grid) in the agent sessions window.
         */
        readonly border?: Hwb;
    };
    readonly agentsChatInput?: {
        /**
         * Background color of the chat input field in the agent sessions window.
         */
        readonly background?: Hwb;
        /**
         * Border color of the chat input field in the agent sessions window.
         */
        readonly border?: Hwb;
        /**
         * Border color of the chat input field when focused in the agent sessions
         * window.
         */
        readonly focusBorder?: Hwb;
        /**
         * Foreground color of the chat input field in the agent sessions window.
         */
        readonly foreground?: Hwb;
        /**
         * Placeholder text color in the chat input field in the agent sessions
         * window.
         */
        readonly placeholderForeground?: Hwb;
    };
    readonly agentsCIBanner?: {
        /**
         * Border color of the banner shown above the chat input when a pull request
         * has failing checks. Its background is a tint of this color.
         */
        readonly border?: Hwb;
        /**
         * Background color of the primary action, such as Fix Checks, in the banner
         * shown when a pull request has failing checks.
         */
        readonly buttonBackground?: Hwb;
        /**
         * Foreground color of the primary action, such as Fix Checks, in the banner
         * shown when a pull request has failing checks.
         */
        readonly buttonForeground?: Hwb;
        /**
         * Background color of the primary action, such as Fix Checks, when hovered
         * in the banner shown when a pull request has failing checks.
         */
        readonly buttonHoverBackground?: Hwb;
        /**
         * Icon color of the banner shown above the chat input when a pull request
         * has failing checks.
         */
        readonly iconForeground?: Hwb;
    };
    readonly agentsDetail?: {
        /**
         * Background color of the docked details pane in the agent sessions window.
         */
        readonly background?: Hwb;
    };
    readonly agentSessionNeedsInput?: {
        /**
         * Foreground color of agent session indicators that need input, including
         * row markers in high contrast themes.
         */
        readonly foreground?: Hwb;
    };
    readonly agentSessionReadIndicator?: {
        /**
         * Foreground color for the read indicator in an agent session.
         */
        readonly foreground?: Hwb;
    };
    readonly agentSessionSelectedBadge?: {
        /**
         * Border color for the badges in selected agent session items.
         */
        readonly border?: Hwb;
    };
    readonly agentSessionSelectedUnfocusedBadge?: {
        /**
         * Border color for the badges in selected agent session items when the view
         * is unfocused.
         */
        readonly border?: Hwb;
    };
    readonly agentsGradient?: {
        /**
         * Tint color used in the background gradient of the agent sessions window
         * shell.
         */
        readonly tintColor?: Hwb;
    };
    readonly agentsNewSessionButton?: {
        /**
         * Background color of the New Session button in the agent sessions sidebar.
         */
        readonly background?: Hwb;
        /**
         * Border color of the New Session button in the agent sessions sidebar.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of the New Session button in the agent sessions sidebar.
         */
        readonly foreground?: Hwb;
        /**
         * Background color of the New Session button when hovered in the agent
         * sessions sidebar.
         */
        readonly hoverBackground?: Hwb;
    };
    readonly agentsPanel?: {
        /**
         * Background color of the card panels (chat, files, terminal) in the agent
         * sessions window.
         */
        readonly background?: Hwb;
        /**
         * Border color of the card panels (chat, files, terminal) in the agent
         * sessions window.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of the card panels (chat, files, terminal) in the agent
         * sessions window.
         */
        readonly foreground?: Hwb;
    };
    readonly agentStatusIndicator?: {
        /**
         * Background color of the agent status indicator in the titlebar.
         */
        readonly background?: Hwb;
    };
    readonly agentsUnreadBadge?: {
        /**
         * Background color of the unread sessions count badge on the sidebar
         * toggle.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of the unread sessions count badge on the sidebar
         * toggle.
         */
        readonly foreground?: Hwb;
    };
    readonly agentsUpdateButton?: {
        /**
         * Background color of the update button when download is complete in the
         * agent sessions window.
         */
        readonly downloadedBackground?: Hwb;
        /**
         * Background color of the update button to show download progress in the
         * agent sessions window.
         */
        readonly downloadingBackground?: Hwb;
    };
    readonly agentsVoice?: {
        /**
         * Background color for the speaking voice state row highlight.
         */
        readonly speakingBackground?: Hwb;
        /**
         * Color for the speaking/active voice state indicator.
         */
        readonly speakingForeground?: Hwb;
    };
    readonly agentsWindowGraphic?: {
        /**
         * Orange used for a project and for code in the graphic that explains the
         * Agents window on the Welcome page.
         */
        readonly orange?: Hwb;
    };
    readonly badge?: {
        /**
         * Badge background color. Badges are small information labels, e.g. for
         * search results count.
         */
        readonly background?: Hwb;
        /**
         * Badge foreground color. Badges are small information labels, e.g. for
         * search results count.
         */
        readonly foreground?: Hwb;
    };
    readonly banner?: {
        /**
         * Banner background color. The banner is shown under the title bar of the
         * window.
         */
        readonly background?: Hwb;
        /**
         * Banner foreground color. The banner is shown under the title bar of the
         * window.
         */
        readonly foreground?: Hwb;
        /**
         * Banner icon color. The banner is shown under the title bar of the window.
         */
        readonly iconForeground?: Hwb;
    };
    readonly breadcrumb?: {
        /**
         * Color of selected breadcrumb items.
         */
        readonly activeSelectionForeground?: Hwb;
        /**
         * Background color of breadcrumb items.
         */
        readonly background?: Hwb;
        /**
         * Color of focused breadcrumb items.
         */
        readonly focusForeground?: Hwb;
        /**
         * Color of focused breadcrumb items.
         */
        readonly foreground?: Hwb;
    };
    readonly breadcrumbPicker?: {
        /**
         * Background color of breadcrumb item picker.
         */
        readonly background?: Hwb;
    };
    readonly browser?: {
        /**
         * Border color for integrated browser pages.
         */
        readonly border?: Hwb;
    };
    readonly button?: {
        /**
         * Button background color.
         */
        readonly background?: Hwb;
        /**
         * Button border color.
         */
        readonly border?: Hwb;
        /**
         * Button foreground color.
         */
        readonly foreground?: Hwb;
        /**
         * Button background color when hovering.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Secondary button background color.
         */
        readonly secondaryBackground?: Hwb;
        /**
         * Secondary button border color.
         */
        readonly secondaryBorder?: Hwb;
        /**
         * Secondary button foreground color.
         */
        readonly secondaryForeground?: Hwb;
        /**
         * Secondary button background color when hovering.
         */
        readonly secondaryHoverBackground?: Hwb;
        /**
         * Button separator color.
         */
        readonly separator?: Hwb;
    };
    readonly chart?: {
        /**
         * Axis color for the chart.
         */
        readonly axis?: Hwb;
        /**
         * Guide line for the chart.
         */
        readonly guide?: Hwb;
        /**
         * Line color for the chart.
         */
        readonly line?: Hwb;
    };
    readonly charts?: {
        /**
         * The blue color used in chart visualizations.
         */
        readonly blue?: Hwb;
        /**
         * The foreground color used in charts.
         */
        readonly foreground?: Hwb;
        /**
         * The green color used in chart visualizations.
         */
        readonly green?: Hwb;
        /**
         * The color used for horizontal lines in charts.
         */
        readonly lines?: Hwb;
        /**
         * The orange color used in chart visualizations.
         */
        readonly orange?: Hwb;
        /**
         * The purple color used in chart visualizations.
         */
        readonly purple?: Hwb;
        /**
         * The red color used in chart visualizations.
         */
        readonly red?: Hwb;
        /**
         * The yellow color used in chart visualizations.
         */
        readonly yellow?: Hwb;
    };
    readonly chat?: {
        /**
         * The background color of a chat avatar.
         */
        readonly avatarBackground?: Hwb;
        /**
         * The foreground color of a chat avatar.
         */
        readonly avatarForeground?: Hwb;
        /**
         * Chat checkpoint separator color.
         */
        readonly checkpointSeparator?: Hwb;
        /**
         * Accent color of the glow shown on the microphone while dictation is
         * listening.
         */
        readonly dictationActiveMicGlow?: Hwb;
        /**
         * The foreground color of a chat edited file in the edited file list.
         */
        readonly editedFileForeground?: Hwb;
        /**
         * Background color of the current search match in a chat transcript.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchBackground?: Hwb;
        /**
         * Background color of the other search matches in a chat transcript. The
         * color must not be opaque so as not to hide underlying content.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchHighlightBackground?: Hwb;
        /**
         * End color of the gradient border of the Copilot Fusion badge (discount or
         * Recommended) in the model picker.
         */
        readonly fusionBadgeGradientEnd?: Hwb;
        /**
         * Start color of the gradient border of the Copilot Fusion badge (discount
         * or Recommended) in the model picker.
         */
        readonly fusionBadgeGradientStart?: Hwb;
        /**
         * Accent color of the animated chat input border shown while a request is
         * in flight.
         */
        readonly inputWorkingBorderColor1?: Hwb;
        /**
         * Unused secondary chat input accent color.
         *
         * @deprecated This color is no longer used. Use
         * 'chat.inputWorkingBorderColor1' to customize the animated chat input
         * border.
         */
        readonly inputWorkingBorderColor2?: Hwb;
        /**
         * Unused tertiary chat input accent color.
         *
         * @deprecated This color is no longer used. Use
         * 'chat.inputWorkingBorderColor1' to customize the animated chat input
         * border.
         */
        readonly inputWorkingBorderColor3?: Hwb;
        /**
         * Foreground color of lines added in chat code block pill.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly linesAddedForeground?: Hwb;
        /**
         * Foreground color of lines removed in chat code block pill.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly linesRemovedForeground?: Hwb;
        /**
         * Foreground color for MCP server compatibility warnings.
         */
        readonly mcpCompatibilityWarningForeground?: Hwb;
        /**
         * The background color of a chat request.
         */
        readonly requestBackground?: Hwb;
        /**
         * The border color of a chat request.
         */
        readonly requestBorder?: Hwb;
        /**
         * Background color of the chat request bubble.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly requestBubbleBackground?: Hwb;
        /**
         * Background color of the chat request bubble on hover.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly requestBubbleHoverBackground?: Hwb;
        /**
         * Border color of code blocks within the chat request bubble.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly requestCodeBorder?: Hwb;
        /**
         * Border color of a Chat Editor with a request in progress.
         */
        readonly 'sessionStateIndicator.inProgressBorder'?: Hwb;
        /**
         * Border color of a Chat Editor that needs attention.
         */
        readonly 'sessionStateIndicator.needsInputBorder'?: Hwb;
        /**
         * Border color of a Chat Editor with an unvisited completion.
         */
        readonly 'sessionStateIndicator.unvisitedBorder'?: Hwb;
        /**
         * The background color of a chat slash command.
         */
        readonly slashCommandBackground?: Hwb;
        /**
         * The foreground color of a chat slash command.
         */
        readonly slashCommandForeground?: Hwb;
        /**
         * The background color of status elements in chat.
         */
        readonly statusBackground?: Hwb;
        /**
         * Shimmer highlight for thinking/working labels.
         */
        readonly thinkingShimmer?: Hwb;
        /**
         * Base accent for the connected Voice Mode ambient glow.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly voiceGlowBaseColor?: Hwb;
        /**
         * Accent color of the Voice Mode glow while connected, including listening
         * and speaking. Derived from chat.voiceGlowBaseColor when unset.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly voiceListeningGlow?: Hwb;
        /**
         * Unused speaking accent color.
         *
         * Needs transparency: an opaque value hides what lies under it.
         *
         * @deprecated This color is no longer used. Use 'chat.voiceListeningGlow'
         * to customize the connected Voice Mode glow.
         */
        readonly voiceSpeakingGlow?: Hwb;
        /**
         * Foreground color of the Insiders VS Code icon in the chat working
         * progress indicator.
         */
        readonly workingProgressInsidersIconForeground?: Hwb;
        /**
         * Foreground color of the Stable VS Code icon in the chat working progress
         * indicator.
         */
        readonly workingProgressStableIconForeground?: Hwb;
    };
    readonly checkbox?: {
        /**
         * Background color of checkbox widget.
         */
        readonly background?: Hwb;
        /**
         * Border color of checkbox widget.
         */
        readonly border?: Hwb;
        /**
         * Background of a disabled checkbox.
         */
        readonly 'disabled.background'?: Hwb;
        /**
         * Foreground of a disabled checkbox.
         */
        readonly 'disabled.foreground'?: Hwb;
        /**
         * Foreground color of checkbox widget.
         */
        readonly foreground?: Hwb;
        /**
         * Background color of checkbox widget when the element it's in is selected.
         */
        readonly selectBackground?: Hwb;
        /**
         * Border color of checkbox widget when the element it's in is selected.
         */
        readonly selectBorder?: Hwb;
    };
    readonly commandCenter?: {
        /**
         * Active background color of the command center.
         */
        readonly activeBackground?: Hwb;
        /**
         * Active border color of the command center.
         */
        readonly activeBorder?: Hwb;
        /**
         * Active foreground color of the command center.
         */
        readonly activeForeground?: Hwb;
        /**
         * Background color of the command center.
         */
        readonly background?: Hwb;
        /**
         * Border color of the command center.
         */
        readonly border?: Hwb;
        /**
         * Command center background color when a program is being debugged.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly debuggingBackground?: Hwb;
        /**
         * Foreground color of the command center.
         */
        readonly foreground?: Hwb;
        /**
         * Border color of the command center when the window is inactive.
         */
        readonly inactiveBorder?: Hwb;
        /**
         * Foreground color of the command center when the window is inactive.
         */
        readonly inactiveForeground?: Hwb;
    };
    readonly commentsView?: {
        /**
         * Icon color for resolved comments.
         */
        readonly resolvedIcon?: Hwb;
        /**
         * Icon color for unresolved comments.
         */
        readonly unresolvedIcon?: Hwb;
    };
    readonly confetti?: {
        /**
         * The first color used in confetti animations.
         */
        readonly color1?: Hwb;
        /**
         * The second color used in confetti animations.
         */
        readonly color2?: Hwb;
        /**
         * The third color used in confetti animations.
         */
        readonly color3?: Hwb;
        /**
         * The fourth color used in confetti animations.
         */
        readonly color4?: Hwb;
        /**
         * The fifth color used in confetti animations.
         */
        readonly color5?: Hwb;
        /**
         * The sixth color used in confetti animations.
         */
        readonly color6?: Hwb;
    };
    readonly debugConsole?: {
        /**
         * Foreground color for error messages in debug REPL console.
         */
        readonly errorForeground?: Hwb;
        /**
         * Foreground color for info messages in debug REPL console.
         */
        readonly infoForeground?: Hwb;
        /**
         * Foreground color for source filenames in debug REPL console.
         */
        readonly sourceForeground?: Hwb;
        /**
         * Foreground color for warning messages in debug REPL console.
         */
        readonly warningForeground?: Hwb;
    };
    readonly debugConsoleInputIcon?: {
        /**
         * Foreground color for debug console input marker icon.
         */
        readonly foreground?: Hwb;
    };
    readonly debugExceptionWidget?: {
        /**
         * Exception widget background color.
         */
        readonly background?: Hwb;
        /**
         * Exception widget border color.
         */
        readonly border?: Hwb;
    };
    readonly debugIcon?: {
        /**
         * Icon color for the current breakpoint stack frame.
         */
        readonly breakpointCurrentStackframeForeground?: Hwb;
        /**
         * Icon color for disabled breakpoints.
         */
        readonly breakpointDisabledForeground?: Hwb;
        /**
         * Icon color for breakpoints.
         */
        readonly breakpointForeground?: Hwb;
        /**
         * Icon color for all breakpoint stack frames.
         */
        readonly breakpointStackframeForeground?: Hwb;
        /**
         * Icon color for unverified breakpoints.
         */
        readonly breakpointUnverifiedForeground?: Hwb;
        /**
         * Debug toolbar icon for continue.
         */
        readonly continueForeground?: Hwb;
        /**
         * Debug toolbar icon for disconnect.
         */
        readonly disconnectForeground?: Hwb;
        /**
         * Debug toolbar icon for pause.
         */
        readonly pauseForeground?: Hwb;
        /**
         * Debug toolbar icon for restart.
         */
        readonly restartForeground?: Hwb;
        /**
         * Debug toolbar icon for start debugging.
         */
        readonly startForeground?: Hwb;
        /**
         * Debug toolbar icon for step back.
         */
        readonly stepBackForeground?: Hwb;
        /**
         * Debug toolbar icon for step into.
         */
        readonly stepIntoForeground?: Hwb;
        /**
         * Debug toolbar icon for step over.
         */
        readonly stepOutForeground?: Hwb;
        /**
         * Debug toolbar icon for step over.
         */
        readonly stepOverForeground?: Hwb;
        /**
         * Debug toolbar icon for stop.
         */
        readonly stopForeground?: Hwb;
    };
    readonly debugTokenExpression?: {
        /**
         * Foreground color for booleans in the debug views (ie. the Variables or
         * Watch view).
         */
        readonly boolean?: Hwb;
        /**
         * Foreground color for expression errors in the debug views (ie. the
         * Variables or Watch view) and for error logs shown in the debug console.
         */
        readonly error?: Hwb;
        /**
         * Foreground color for the token names shown in the debug views (ie. the
         * Variables or Watch view).
         */
        readonly name?: Hwb;
        /**
         * Foreground color for numbers in the debug views (ie. the Variables or
         * Watch view).
         */
        readonly number?: Hwb;
        /**
         * Foreground color for strings in the debug views (ie. the Variables or
         * Watch view).
         */
        readonly string?: Hwb;
        /**
         * Foreground color for the token types shown in the debug views (ie. the
         * Variables or Watch view).
         */
        readonly type?: Hwb;
        /**
         * Foreground color for the token values shown in the debug views (ie. the
         * Variables or Watch view).
         */
        readonly value?: Hwb;
    };
    readonly debugToolBar?: {
        /**
         * Debug toolbar background color.
         */
        readonly background?: Hwb;
        /**
         * Debug toolbar border color.
         */
        readonly border?: Hwb;
    };
    readonly debugView?: {
        /**
         * Background color for a label shown in the CALL STACK view when the
         * debugger breaks on an exception.
         */
        readonly exceptionLabelBackground?: Hwb;
        /**
         * Foreground color for a label shown in the CALL STACK view when the
         * debugger breaks on an exception.
         */
        readonly exceptionLabelForeground?: Hwb;
        /**
         * Background color for a label in the CALL STACK view showing the current
         * session's or thread's state.
         */
        readonly stateLabelBackground?: Hwb;
        /**
         * Foreground color for a label in the CALL STACK view showing the current
         * session's or thread's state.
         */
        readonly stateLabelForeground?: Hwb;
        /**
         * Color used to highlight value changes in the debug views (ie. in the
         * Variables view).
         */
        readonly valueChangedHighlight?: Hwb;
    };
    readonly diffEditor?: {
        /**
         * Border color between the two text editors.
         */
        readonly border?: Hwb;
        /**
         * Color of the diff editor's diagonal fill. The diagonal fill is used in
         * side-by-side diff views.
         */
        readonly diagonalFill?: Hwb;
        /**
         * Background color for lines that got inserted. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly insertedLineBackground?: Hwb;
        /**
         * Background color for text that got inserted. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly insertedTextBackground?: Hwb;
        /**
         * Outline color for the text that got inserted.
         */
        readonly insertedTextBorder?: Hwb;
        /**
         * The border color for text that got moved in the diff editor.
         */
        readonly 'move.border'?: Hwb;
        /**
         * The active border color for text that got moved in the diff editor.
         */
        readonly 'moveActive.border'?: Hwb;
        /**
         * Background color for lines that got removed. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly removedLineBackground?: Hwb;
        /**
         * Background color for text that got removed. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly removedTextBackground?: Hwb;
        /**
         * Outline color for text that got removed.
         */
        readonly removedTextBorder?: Hwb;
        /**
         * The background color of unchanged code in the diff editor.
         */
        readonly unchangedCodeBackground?: Hwb;
        /**
         * The background color of unchanged blocks in the diff editor.
         */
        readonly unchangedRegionBackground?: Hwb;
        /**
         * The foreground color of unchanged blocks in the diff editor.
         */
        readonly unchangedRegionForeground?: Hwb;
        /**
         * The color of the shadow around unchanged region widgets.
         */
        readonly unchangedRegionShadow?: Hwb;
    };
    readonly diffEditorGutter?: {
        /**
         * Background color for the margin where lines got inserted.
         */
        readonly insertedLineBackground?: Hwb;
        /**
         * Background color for the margin where lines got removed.
         */
        readonly removedLineBackground?: Hwb;
    };
    readonly diffEditorOverview?: {
        /**
         * Diff overview ruler foreground for inserted content.
         */
        readonly insertedForeground?: Hwb;
        /**
         * Diff overview ruler foreground for removed content.
         */
        readonly removedForeground?: Hwb;
    };
    readonly dropdown?: {
        /**
         * Dropdown background.
         */
        readonly background?: Hwb;
        /**
         * Dropdown border.
         */
        readonly border?: Hwb;
        /**
         * Dropdown foreground.
         */
        readonly foreground?: Hwb;
        /**
         * Dropdown list background.
         */
        readonly listBackground?: Hwb;
    };
    readonly editor?: {
        /**
         * Editor background color.
         */
        readonly background?: Hwb;
        /**
         * Border color of the editor surface in the modern layout.
         */
        readonly border?: Hwb;
        /**
         * The border color for an IME composition.
         */
        readonly compositionBorder?: Hwb;
        /**
         * Color of the current search match.
         */
        readonly findMatchBackground?: Hwb;
        /**
         * Border color of the current search match.
         */
        readonly findMatchBorder?: Hwb;
        /**
         * Text color of the current search match.
         */
        readonly findMatchForeground?: Hwb;
        /**
         * Color of the other search matches. The color must not be opaque so as not
         * to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchHighlightBackground?: Hwb;
        /**
         * Border color of the other search matches.
         */
        readonly findMatchHighlightBorder?: Hwb;
        /**
         * Foreground color of the other search matches.
         */
        readonly findMatchHighlightForeground?: Hwb;
        /**
         * Color of the range limiting the search. The color must not be opaque so
         * as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findRangeHighlightBackground?: Hwb;
        /**
         * Border color of the range limiting the search. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findRangeHighlightBorder?: Hwb;
        /**
         * Background color for the highlight of line at focused stack frame
         * position.
         */
        readonly focusedStackFrameHighlightBackground?: Hwb;
        /**
         * Background color behind folded ranges. The color must not be opaque so as
         * not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly foldBackground?: Hwb;
        /**
         * Color of the collapsed text after the first line of a folded range.
         */
        readonly foldPlaceholderForeground?: Hwb;
        /**
         * Editor default foreground color.
         */
        readonly foreground?: Hwb;
        /**
         * Highlight below the word for which a hover is shown. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly hoverHighlightBackground?: Hwb;
        /**
         * Background color for the highlight of line at the cursor position when
         * the editor is not focused.
         */
        readonly inactiveLineHighlightBackground?: Hwb;
        /**
         * Color of the selection in an inactive editor. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly inactiveSelectionBackground?: Hwb;
        /**
         * Color for the debug inline value background.
         */
        readonly inlineValuesBackground?: Hwb;
        /**
         * Color for the debug inline value text.
         */
        readonly inlineValuesForeground?: Hwb;
        /**
         * Background color for the highlight of line at the cursor position.
         */
        readonly lineHighlightBackground?: Hwb;
        /**
         * Background color for the border around the line at the cursor position.
         */
        readonly lineHighlightBorder?: Hwb;
        /**
         * Background color when the editor auto renames on type.
         */
        readonly linkedEditingBackground?: Hwb;
        /**
         * Foreground color of the placeholder text in the editor.
         */
        readonly 'placeholder.foreground'?: Hwb;
        /**
         * Background color of highlighted ranges, like by quick open and find
         * features. The color must not be opaque so as not to hide underlying
         * decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly rangeHighlightBackground?: Hwb;
        /**
         * Background color of the border around highlighted ranges.
         */
        readonly rangeHighlightBorder?: Hwb;
        /**
         * Color of the editor selection.
         */
        readonly selectionBackground?: Hwb;
        /**
         * Color of the selected text for high contrast.
         */
        readonly selectionForeground?: Hwb;
        /**
         * Color for regions with the same content as the selection. The color must
         * not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly selectionHighlightBackground?: Hwb;
        /**
         * Border color for regions with the same content as the selection.
         */
        readonly selectionHighlightBorder?: Hwb;
        /**
         * Highlight background color of the final tabstop of a snippet.
         */
        readonly snippetFinalTabstopHighlightBackground?: Hwb;
        /**
         * Highlight border color of the final tabstop of a snippet.
         */
        readonly snippetFinalTabstopHighlightBorder?: Hwb;
        /**
         * Highlight background color of a snippet tabstop.
         */
        readonly snippetTabstopHighlightBackground?: Hwb;
        /**
         * Highlight border color of a snippet tabstop.
         */
        readonly snippetTabstopHighlightBorder?: Hwb;
        /**
         * Background color for the highlight of line at the top stack frame
         * position.
         */
        readonly stackFrameHighlightBackground?: Hwb;
        /**
         * Background color of highlighted symbol, like for go to definition or go
         * next/previous symbol. The color must not be opaque so as not to hide
         * underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly symbolHighlightBackground?: Hwb;
        /**
         * Background color of the border around highlighted symbols.
         */
        readonly symbolHighlightBorder?: Hwb;
        /**
         * Background color of a symbol during read-access, like reading a variable.
         * The color must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly wordHighlightBackground?: Hwb;
        /**
         * Border color of a symbol during read-access, like reading a variable.
         */
        readonly wordHighlightBorder?: Hwb;
        /**
         * Background color of a symbol during write-access, like writing to a
         * variable. The color must not be opaque so as not to hide underlying
         * decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly wordHighlightStrongBackground?: Hwb;
        /**
         * Border color of a symbol during write-access, like writing to a variable.
         */
        readonly wordHighlightStrongBorder?: Hwb;
        /**
         * Background color of a textual occurrence for a symbol. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly wordHighlightTextBackground?: Hwb;
        /**
         * Border color of a textual occurrence for a symbol.
         */
        readonly wordHighlightTextBorder?: Hwb;
    };
    readonly editorActionList?: {
        /**
         * Action List background color.
         */
        readonly background?: Hwb;
        /**
         * Action List background color for the focused item.
         */
        readonly focusBackground?: Hwb;
        /**
         * Action List foreground color for the focused item.
         */
        readonly focusForeground?: Hwb;
        /**
         * Action List foreground color.
         */
        readonly foreground?: Hwb;
    };
    readonly editorActiveLineNumber?: {
        /**
         * Color of editor active line number.
         *
         * @deprecated Id is deprecated. Use 'editorLineNumber.activeForeground'
         * instead.
         */
        readonly foreground?: Hwb;
    };
    readonly editorBracketHighlight?: {
        /**
         * Foreground color of brackets (1). Requires enabling bracket pair
         * colorization.
         */
        readonly foreground1?: Hwb;
        /**
         * Foreground color of brackets (2). Requires enabling bracket pair
         * colorization.
         */
        readonly foreground2?: Hwb;
        /**
         * Foreground color of brackets (3). Requires enabling bracket pair
         * colorization.
         */
        readonly foreground3?: Hwb;
        /**
         * Foreground color of brackets (4). Requires enabling bracket pair
         * colorization.
         */
        readonly foreground4?: Hwb;
        /**
         * Foreground color of brackets (5). Requires enabling bracket pair
         * colorization.
         */
        readonly foreground5?: Hwb;
        /**
         * Foreground color of brackets (6). Requires enabling bracket pair
         * colorization.
         */
        readonly foreground6?: Hwb;
        /**
         * Foreground color of unexpected brackets.
         */
        readonly 'unexpectedBracket.foreground'?: Hwb;
    };
    readonly editorBracketMatch?: {
        /**
         * Background color behind matching brackets.
         */
        readonly background?: Hwb;
        /**
         * Color for matching brackets boxes.
         */
        readonly border?: Hwb;
        /**
         * Foreground color for matching brackets.
         */
        readonly foreground?: Hwb;
    };
    readonly editorBracketPairGuide?: {
        /**
         * Background color of active bracket pair guides (1). Requires enabling
         * bracket pair guides.
         */
        readonly activeBackground1?: Hwb;
        /**
         * Background color of active bracket pair guides (2). Requires enabling
         * bracket pair guides.
         */
        readonly activeBackground2?: Hwb;
        /**
         * Background color of active bracket pair guides (3). Requires enabling
         * bracket pair guides.
         */
        readonly activeBackground3?: Hwb;
        /**
         * Background color of active bracket pair guides (4). Requires enabling
         * bracket pair guides.
         */
        readonly activeBackground4?: Hwb;
        /**
         * Background color of active bracket pair guides (5). Requires enabling
         * bracket pair guides.
         */
        readonly activeBackground5?: Hwb;
        /**
         * Background color of active bracket pair guides (6). Requires enabling
         * bracket pair guides.
         */
        readonly activeBackground6?: Hwb;
        /**
         * Background color of inactive bracket pair guides (1). Requires enabling
         * bracket pair guides.
         */
        readonly background1?: Hwb;
        /**
         * Background color of inactive bracket pair guides (2). Requires enabling
         * bracket pair guides.
         */
        readonly background2?: Hwb;
        /**
         * Background color of inactive bracket pair guides (3). Requires enabling
         * bracket pair guides.
         */
        readonly background3?: Hwb;
        /**
         * Background color of inactive bracket pair guides (4). Requires enabling
         * bracket pair guides.
         */
        readonly background4?: Hwb;
        /**
         * Background color of inactive bracket pair guides (5). Requires enabling
         * bracket pair guides.
         */
        readonly background5?: Hwb;
        /**
         * Background color of inactive bracket pair guides (6). Requires enabling
         * bracket pair guides.
         */
        readonly background6?: Hwb;
    };
    readonly editorCodeLens?: {
        /**
         * Foreground color of editor CodeLens.
         */
        readonly foreground?: Hwb;
    };
    readonly editorCommentsWidget?: {
        /**
         * Color of background for currently selected or hovered comment range.
         */
        readonly rangeActiveBackground?: Hwb;
        /**
         * Color of background for comment ranges.
         */
        readonly rangeBackground?: Hwb;
        /**
         * Color of the outline around the code that a floating comment thread is
         * about, and of the line connecting the thread to that code, when the
         * thread is neither resolved nor unresolved.
         */
        readonly rangeBorder?: Hwb;
        /**
         * Background color for comment reply input box.
         */
        readonly replyInputBackground?: Hwb;
        /**
         * Color of borders and arrow for resolved comments.
         */
        readonly resolvedBorder?: Hwb;
        /**
         * Color of borders and arrow for unresolved comments.
         */
        readonly unresolvedBorder?: Hwb;
    };
    readonly editorCursor?: {
        /**
         * The background color of the editor cursor. Allows customizing the color
         * of a character overlapped by a block cursor.
         */
        readonly background?: Hwb;
        /**
         * Color of the editor cursor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorError?: {
        /**
         * Background color of error text in the editor. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly background?: Hwb;
        /**
         * If set, color of double underlines for errors in the editor.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of error squigglies in the editor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorGhostText?: {
        /**
         * Background color of the ghost text in the editor.
         */
        readonly background?: Hwb;
        /**
         * Border color of ghost text in the editor.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of the ghost text in the editor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorGroup?: {
        /**
         * Color to separate multiple editor groups from each other. Editor groups
         * are the containers of editors.
         */
        readonly border?: Hwb;
        /**
         * Background color when dragging editors around. The color should have
         * transparency so that the editor contents can still shine through.
         */
        readonly dropBackground?: Hwb;
        /**
         * Background color of text shown over editors when dragging files. This
         * text informs the user that they can hold shift to drop into the editor.
         */
        readonly dropIntoPromptBackground?: Hwb;
        /**
         * Border color of text shown over editors when dragging files. This text
         * informs the user that they can hold shift to drop into the editor.
         */
        readonly dropIntoPromptBorder?: Hwb;
        /**
         * Foreground color of text shown over editors when dragging files. This
         * text informs the user that they can hold shift to drop into the editor.
         */
        readonly dropIntoPromptForeground?: Hwb;
        /**
         * Background color of an empty editor group. Editor groups are the
         * containers of editors.
         */
        readonly emptyBackground?: Hwb;
        /**
         * Border color of an empty editor group that is focused. Editor groups are
         * the containers of editors.
         */
        readonly focusedEmptyBorder?: Hwb;
    };
    readonly editorGroupHeader?: {
        /**
         * Border color of the editor group title header. Editor groups are the
         * containers of editors.
         */
        readonly border?: Hwb;
        /**
         * Background color of connected tab strips in editor group and pane headers
         * when the modern UI is enabled.
         */
        readonly connectedTabsBackground?: Hwb;
        /**
         * Background color of the editor group title header when
         * (`"workbench.editor.showTabs": "single"`). Editor groups are the
         * containers of editors.
         */
        readonly noTabsBackground?: Hwb;
        /**
         * Background color of the editor group title header when tabs are enabled.
         * Editor groups are the containers of editors.
         */
        readonly tabsBackground?: Hwb;
        /**
         * Border color of the editor group title header when tabs are enabled.
         * Editor groups are the containers of editors.
         */
        readonly tabsBorder?: Hwb;
    };
    readonly editorGutter?: {
        /**
         * Editor gutter background color for lines that are added.
         */
        readonly addedBackground?: Hwb;
        /**
         * Editor gutter secondary background color for lines that are added.
         */
        readonly addedSecondaryBackground?: Hwb;
        /**
         * Background color of the editor gutter. The gutter contains the glyph
         * margins and the line numbers.
         */
        readonly background?: Hwb;
        /**
         * Editor gutter decoration color for commenting glyphs for comment threads
         * with draft comments.
         */
        readonly commentDraftGlyphForeground?: Hwb;
        /**
         * Editor gutter decoration color for commenting glyphs.
         */
        readonly commentGlyphForeground?: Hwb;
        /**
         * Editor gutter decoration color for commenting ranges. This color should
         * be opaque.
         */
        readonly commentRangeForeground?: Hwb;
        /**
         * Editor gutter decoration color for commenting glyphs for unresolved
         * comment threads.
         */
        readonly commentUnresolvedGlyphForeground?: Hwb;
        /**
         * Editor gutter background color for lines that are deleted.
         */
        readonly deletedBackground?: Hwb;
        /**
         * Editor gutter secondary background color for lines that are deleted.
         */
        readonly deletedSecondaryBackground?: Hwb;
        /**
         * Color of the folding control in the editor gutter.
         */
        readonly foldingControlForeground?: Hwb;
        /**
         * Editor gutter decoration color for gutter item background. This color
         * should be opaque.
         */
        readonly itemBackground?: Hwb;
        /**
         * Editor gutter decoration color for gutter item glyphs.
         */
        readonly itemGlyphForeground?: Hwb;
        /**
         * Editor gutter background color for lines that are modified.
         */
        readonly modifiedBackground?: Hwb;
        /**
         * Editor gutter secondary background color for lines that are modified.
         */
        readonly modifiedSecondaryBackground?: Hwb;
    };
    readonly editorHint?: {
        /**
         * If set, color of double underlines for hints in the editor.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of hint squigglies in the editor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorHoverWidget?: {
        /**
         * Background color of the editor hover.
         */
        readonly background?: Hwb;
        /**
         * Border color of the editor hover.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of the editor hover.
         */
        readonly foreground?: Hwb;
        /**
         * Foreground color of the active item in the parameter hint.
         */
        readonly highlightForeground?: Hwb;
        /**
         * Foreground color of links in hovers. When not set, the text link colors
         * are used.
         */
        readonly linkForeground?: Hwb;
        /**
         * Background color of the editor hover status bar.
         */
        readonly statusBarBackground?: Hwb;
    };
    readonly editorIndentGuide?: {
        /**
         * Color of the active editor indentation guides.
         *
         * @deprecated 'editorIndentGuide.activeBackground' is deprecated. Use
         * 'editorIndentGuide.activeBackground1' instead.
         */
        readonly activeBackground?: Hwb;
        /**
         * Color of the active editor indentation guides (1).
         */
        readonly activeBackground1?: Hwb;
        /**
         * Color of the active editor indentation guides (2).
         */
        readonly activeBackground2?: Hwb;
        /**
         * Color of the active editor indentation guides (3).
         */
        readonly activeBackground3?: Hwb;
        /**
         * Color of the active editor indentation guides (4).
         */
        readonly activeBackground4?: Hwb;
        /**
         * Color of the active editor indentation guides (5).
         */
        readonly activeBackground5?: Hwb;
        /**
         * Color of the active editor indentation guides (6).
         */
        readonly activeBackground6?: Hwb;
        /**
         * Color of the editor indentation guides.
         *
         * @deprecated 'editorIndentGuide.background' is deprecated. Use
         * 'editorIndentGuide.background1' instead.
         */
        readonly background?: Hwb;
        /**
         * Color of the editor indentation guides (1).
         */
        readonly background1?: Hwb;
        /**
         * Color of the editor indentation guides (2).
         */
        readonly background2?: Hwb;
        /**
         * Color of the editor indentation guides (3).
         */
        readonly background3?: Hwb;
        /**
         * Color of the editor indentation guides (4).
         */
        readonly background4?: Hwb;
        /**
         * Color of the editor indentation guides (5).
         */
        readonly background5?: Hwb;
        /**
         * Color of the editor indentation guides (6).
         */
        readonly background6?: Hwb;
    };
    readonly editorInfo?: {
        /**
         * Background color of info text in the editor. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly background?: Hwb;
        /**
         * If set, color of double underlines for infos in the editor.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of info squigglies in the editor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorInlayHint?: {
        /**
         * Background color of inline hints.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of inline hints.
         */
        readonly foreground?: Hwb;
        /**
         * Background color of inline hints for parameters.
         */
        readonly parameterBackground?: Hwb;
        /**
         * Foreground color of inline hints for parameters.
         */
        readonly parameterForeground?: Hwb;
        /**
         * Background color of inline hints for types.
         */
        readonly typeBackground?: Hwb;
        /**
         * Foreground color of inline hints for types.
         */
        readonly typeForeground?: Hwb;
    };
    readonly editorLightBulb?: {
        /**
         * The color used for the lightbulb actions icon.
         */
        readonly foreground?: Hwb;
    };
    readonly editorLightBulbAi?: {
        /**
         * The color used for the lightbulb AI icon.
         */
        readonly foreground?: Hwb;
    };
    readonly editorLightBulbAutoFix?: {
        /**
         * The color used for the lightbulb auto fix actions icon.
         */
        readonly foreground?: Hwb;
    };
    readonly editorLineNumber?: {
        /**
         * Color of editor active line number.
         */
        readonly activeForeground?: Hwb;
        /**
         * Color of the final editor line when editor.renderFinalNewline is set to
         * dimmed.
         */
        readonly dimmedForeground?: Hwb;
        /**
         * Color of editor line numbers.
         */
        readonly foreground?: Hwb;
    };
    readonly editorLink?: {
        /**
         * Color of active links.
         */
        readonly activeForeground?: Hwb;
    };
    readonly editorMarkerNavigation?: {
        /**
         * Editor marker navigation widget background.
         */
        readonly background?: Hwb;
    };
    readonly editorMarkerNavigationError?: {
        /**
         * Editor marker navigation widget error color.
         */
        readonly background?: Hwb;
        /**
         * Editor marker navigation widget error heading background.
         */
        readonly headerBackground?: Hwb;
    };
    readonly editorMarkerNavigationInfo?: {
        /**
         * Editor marker navigation widget info color.
         */
        readonly background?: Hwb;
        /**
         * Editor marker navigation widget info heading background.
         */
        readonly headerBackground?: Hwb;
    };
    readonly editorMarkerNavigationWarning?: {
        /**
         * Editor marker navigation widget warning color.
         */
        readonly background?: Hwb;
        /**
         * Editor marker navigation widget warning heading background.
         */
        readonly headerBackground?: Hwb;
    };
    readonly editorMinimap?: {
        /**
         * Minimap marker color for inline chat inserted content.
         */
        readonly inlineChatInserted?: Hwb;
    };
    readonly editorMultiCursor?: {
        /**
         * The background color of the primary editor cursor when multiple cursors
         * are present. Allows customizing the color of a character overlapped by a
         * block cursor.
         */
        readonly 'primary.background'?: Hwb;
        /**
         * Color of the primary editor cursor when multiple cursors are present.
         */
        readonly 'primary.foreground'?: Hwb;
        /**
         * The background color of secondary editor cursors when multiple cursors
         * are present. Allows customizing the color of a character overlapped by a
         * block cursor.
         */
        readonly 'secondary.background'?: Hwb;
        /**
         * Color of secondary editor cursors when multiple cursors are present.
         */
        readonly 'secondary.foreground'?: Hwb;
    };
    readonly editorOverviewRuler?: {
        /**
         * Overview ruler marker color for added content.
         */
        readonly addedForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for agent feedback. This color
         * should be opaque.
         */
        readonly agentFeedbackForeground?: Hwb;
        /**
         * Background color of the editor overview ruler.
         */
        readonly background?: Hwb;
        /**
         * Color of the overview ruler border.
         */
        readonly border?: Hwb;
        /**
         * Overview ruler marker color for matching brackets.
         */
        readonly bracketMatchForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for comment threads with draft
         * comments. This color should be opaque.
         */
        readonly commentDraftForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for resolved comments. This color
         * should be opaque.
         */
        readonly commentForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for unresolved comments. This
         * color should be opaque.
         */
        readonly commentUnresolvedForeground?: Hwb;
        /**
         * Common ancestor overview ruler foreground for inline merge-conflicts.
         */
        readonly commonContentForeground?: Hwb;
        /**
         * Current overview ruler foreground for inline merge-conflicts.
         */
        readonly currentContentForeground?: Hwb;
        /**
         * Overview ruler marker color for deleted content.
         */
        readonly deletedForeground?: Hwb;
        /**
         * Overview ruler marker color for errors.
         */
        readonly errorForeground?: Hwb;
        /**
         * Overview ruler marker color for find matches. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchForeground?: Hwb;
        /**
         * Incoming overview ruler foreground for inline merge-conflicts.
         */
        readonly incomingContentForeground?: Hwb;
        /**
         * Overview ruler marker color for infos.
         */
        readonly infoForeground?: Hwb;
        /**
         * Overview ruler marker color for inline chat inserted content.
         */
        readonly inlineChatInserted?: Hwb;
        /**
         * Overview ruler marker color for inline chat removed content.
         */
        readonly inlineChatRemoved?: Hwb;
        /**
         * Overview ruler marker color for modified content.
         */
        readonly modifiedForeground?: Hwb;
        /**
         * Overview ruler marker color for range highlights. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly rangeHighlightForeground?: Hwb;
        /**
         * Overview ruler marker color for selection highlights. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly selectionHighlightForeground?: Hwb;
        /**
         * Overview ruler marker color for warnings.
         */
        readonly warningForeground?: Hwb;
        /**
         * Overview ruler marker color for symbol highlights. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly wordHighlightForeground?: Hwb;
        /**
         * Overview ruler marker color for write-access symbol highlights. The color
         * must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly wordHighlightStrongForeground?: Hwb;
        /**
         * Overview ruler marker color of a textual occurrence for a symbol. The
         * color must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly wordHighlightTextForeground?: Hwb;
    };
    readonly editorPane?: {
        /**
         * Background color of the editor pane visible on the left and right side of
         * the centered editor layout.
         */
        readonly background?: Hwb;
    };
    readonly editorRuler?: {
        /**
         * Color of the editor rulers.
         */
        readonly foreground?: Hwb;
    };
    readonly editorStickyScroll?: {
        /**
         * Background color of sticky scroll in the editor.
         */
        readonly background?: Hwb;
        /**
         * Border color of sticky scroll in the editor.
         */
        readonly border?: Hwb;
        /**
         * Shadow color of sticky scroll in the editor.
         */
        readonly shadow?: Hwb;
    };
    readonly editorStickyScrollGutter?: {
        /**
         * Background color of the gutter part of sticky scroll in the editor.
         */
        readonly background?: Hwb;
    };
    readonly editorStickyScrollHover?: {
        /**
         * Background color of sticky scroll on hover in the editor.
         */
        readonly background?: Hwb;
    };
    readonly editorSuggestWidget?: {
        /**
         * Background color of the suggest widget.
         */
        readonly background?: Hwb;
        /**
         * Border color of the suggest widget.
         */
        readonly border?: Hwb;
        /**
         * Color of the match highlights in the suggest widget when an item is
         * focused.
         */
        readonly focusHighlightForeground?: Hwb;
        /**
         * Outline color of the focused (keyboard-navigated) entry in the suggest
         * widget.
         */
        readonly focusOutline?: Hwb;
        /**
         * Foreground color of the suggest widget.
         */
        readonly foreground?: Hwb;
        /**
         * Color of the match highlights in the suggest widget.
         */
        readonly highlightForeground?: Hwb;
        /**
         * Background color of the selected entry in the suggest widget.
         */
        readonly selectedBackground?: Hwb;
        /**
         * Foreground color of the selected entry in the suggest widget.
         */
        readonly selectedForeground?: Hwb;
        /**
         * Icon foreground color of the selected entry in the suggest widget.
         */
        readonly selectedIconForeground?: Hwb;
    };
    readonly editorSuggestWidgetStatus?: {
        /**
         * Foreground color of the suggest widget status.
         */
        readonly foreground?: Hwb;
    };
    readonly editorUnicodeHighlight?: {
        /**
         * Background color used to highlight Unicode characters.
         */
        readonly background?: Hwb;
        /**
         * Border color used to highlight Unicode characters.
         */
        readonly border?: Hwb;
    };
    readonly editorUnnecessaryCode?: {
        /**
         * Border color of unnecessary (unused) source code in the editor.
         */
        readonly border?: Hwb;
        /**
         * Opacity of unnecessary (unused) source code in the editor. For example,
         * "#000000c0" will render the code with 75% opacity. For high contrast
         * themes, use the 'editorUnnecessaryCode.border' theme color to underline
         * unnecessary code instead of fading it out.
         */
        readonly opacity?: Hwb;
    };
    readonly editorWarning?: {
        /**
         * Background color of warning text in the editor. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly background?: Hwb;
        /**
         * If set, color of double underlines for warnings in the editor.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of warning squigglies in the editor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorWhitespace?: {
        /**
         * Color of whitespace characters in the editor.
         */
        readonly foreground?: Hwb;
    };
    readonly editorWidget?: {
        /**
         * Background color of editor widgets, such as find/replace.
         */
        readonly background?: Hwb;
        /**
         * Border color of editor widgets. The color is only used if the widget
         * chooses to have a border and if the color is not overridden by a widget.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of editor widgets, such as find/replace.
         */
        readonly foreground?: Hwb;
        /**
         * Border color of the resize bar of editor widgets. The color is only used
         * if the widget chooses to have a resize border and if the color is not
         * overridden by a widget.
         */
        readonly resizeBorder?: Hwb;
    };
    readonly editorWordWrapIndicator?: {
        /**
         * Color of the indicator shown at the end of a soft wrapped line in the
         * editor.
         */
        readonly foreground?: Hwb;
    };
    readonly extensionBadge?: {
        /**
         * Background color for the remote badge in the extensions view.
         */
        readonly remoteBackground?: Hwb;
        /**
         * Foreground color for the remote badge in the extensions view.
         */
        readonly remoteForeground?: Hwb;
    };
    readonly extensionButton?: {
        /**
         * Button background color for extension actions.
         */
        readonly background?: Hwb;
        /**
         * Button border color for extension actions.
         */
        readonly border?: Hwb;
        /**
         * Button foreground color for extension actions.
         */
        readonly foreground?: Hwb;
        /**
         * Button background hover color for extension actions.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Button background color for extension actions that stand out (e.g.
         * install button).
         */
        readonly prominentBackground?: Hwb;
        /**
         * Button foreground color for extension actions that stand out (e.g.
         * install button).
         */
        readonly prominentForeground?: Hwb;
        /**
         * Button background hover color for extension actions that stand out (e.g.
         * install button).
         */
        readonly prominentHoverBackground?: Hwb;
        /**
         * Button separator color for extension actions.
         */
        readonly separator?: Hwb;
    };
    readonly extensionIcon?: {
        /**
         * The icon color for pre-release extension.
         */
        readonly preReleaseForeground?: Hwb;
        /**
         * The icon color for private extensions.
         */
        readonly privateForeground?: Hwb;
        /**
         * The icon color for extension sponsor.
         */
        readonly sponsorForeground?: Hwb;
        /**
         * The icon color for extension ratings.
         */
        readonly starForeground?: Hwb;
        /**
         * The icon color for extension verified publisher.
         */
        readonly verifiedForeground?: Hwb;
    };
    readonly git?: {
        /**
         * Color for the blame editor decoration.
         */
        readonly 'blame.editorDecorationForeground'?: Hwb;
    };
    readonly gitDecoration?: {
        /**
         * Color for added resources.
         */
        readonly addedResourceForeground?: Hwb;
        /**
         * Color for resources with conflicts.
         */
        readonly conflictingResourceForeground?: Hwb;
        /**
         * Color for deleted resources.
         */
        readonly deletedResourceForeground?: Hwb;
        /**
         * Color for ignored resources.
         */
        readonly ignoredResourceForeground?: Hwb;
        /**
         * Color for modified resources.
         */
        readonly modifiedResourceForeground?: Hwb;
        /**
         * Color for renamed or copied resources.
         */
        readonly renamedResourceForeground?: Hwb;
        /**
         * Color for deleted resources which have been staged.
         */
        readonly stageDeletedResourceForeground?: Hwb;
        /**
         * Color for modified resources which have been staged.
         */
        readonly stageModifiedResourceForeground?: Hwb;
        /**
         * Color for submodule resources.
         */
        readonly submoduleResourceForeground?: Hwb;
        /**
         * Color for untracked resources.
         */
        readonly untrackedResourceForeground?: Hwb;
    };
    readonly icon?: {
        /**
         * The default color for icons in the workbench.
         */
        readonly foreground?: Hwb;
    };
    readonly inactiveSessionView?: {
        /**
         * Background color of an inactive session view in the agent sessions
         * window.
         */
        readonly background?: Hwb;
        /**
         * Foreground color of an inactive session view in the agent sessions
         * window.
         */
        readonly foreground?: Hwb;
    };
    readonly inlineChat?: {
        /**
         * Background color of the interactive editor widget.
         */
        readonly background?: Hwb;
        /**
         * Border color of the interactive editor widget.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of the interactive editor widget.
         */
        readonly foreground?: Hwb;
        /**
         * Shadow color of the interactive editor widget.
         */
        readonly shadow?: Hwb;
    };
    readonly inlineChatDiff?: {
        /**
         * Background color of inserted text in the interactive editor input.
         */
        readonly inserted?: Hwb;
        /**
         * Background color of removed text in the interactive editor input.
         */
        readonly removed?: Hwb;
    };
    readonly inlineChatInput?: {
        /**
         * Background color of the interactive editor input.
         */
        readonly background?: Hwb;
        /**
         * Border color of the interactive editor input.
         */
        readonly border?: Hwb;
        /**
         * Border color of the interactive editor input when focused.
         */
        readonly focusBorder?: Hwb;
        /**
         * Foreground color of the interactive editor input placeholder.
         */
        readonly placeholderForeground?: Hwb;
    };
    readonly inlineEdit?: {
        /**
         * Background color for the inline edit gutter indicator.
         */
        readonly 'gutterIndicator.background'?: Hwb;
        /**
         * Background color for the primary inline edit gutter indicator.
         */
        readonly 'gutterIndicator.primaryBackground'?: Hwb;
        /**
         * Border color for the primary inline edit gutter indicator.
         */
        readonly 'gutterIndicator.primaryBorder'?: Hwb;
        /**
         * Foreground color for the primary inline edit gutter indicator.
         */
        readonly 'gutterIndicator.primaryForeground'?: Hwb;
        /**
         * Background color for the secondary inline edit gutter indicator.
         */
        readonly 'gutterIndicator.secondaryBackground'?: Hwb;
        /**
         * Border color for the secondary inline edit gutter indicator.
         */
        readonly 'gutterIndicator.secondaryBorder'?: Hwb;
        /**
         * Foreground color for the secondary inline edit gutter indicator.
         */
        readonly 'gutterIndicator.secondaryForeground'?: Hwb;
        /**
         * Background color for the successful inline edit gutter indicator.
         */
        readonly 'gutterIndicator.successfulBackground'?: Hwb;
        /**
         * Border color for the successful inline edit gutter indicator.
         */
        readonly 'gutterIndicator.successfulBorder'?: Hwb;
        /**
         * Foreground color for the successful inline edit gutter indicator.
         */
        readonly 'gutterIndicator.successfulForeground'?: Hwb;
        /**
         * Background color for the modified text in inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly modifiedBackground?: Hwb;
        /**
         * Border color for the modified text in inline edits.
         */
        readonly modifiedBorder?: Hwb;
        /**
         * Background color for the changed lines in the modified text of inline
         * edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly modifiedChangedLineBackground?: Hwb;
        /**
         * Overlay color for the changed text in the modified text of inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly modifiedChangedTextBackground?: Hwb;
        /**
         * Background color for the original text in inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly originalBackground?: Hwb;
        /**
         * Border color for the original text in inline edits.
         */
        readonly originalBorder?: Hwb;
        /**
         * Background color for the changed lines in the original text of inline
         * edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly originalChangedLineBackground?: Hwb;
        /**
         * Overlay color for the changed text in the original text of inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly originalChangedTextBackground?: Hwb;
        /**
         * Modified border color for the inline edits widget when tab will accept
         * it.
         */
        readonly tabWillAcceptModifiedBorder?: Hwb;
        /**
         * Original border color for the inline edits widget over the original text
         * when tab will accept it.
         */
        readonly tabWillAcceptOriginalBorder?: Hwb;
    };
    readonly input?: {
        /**
         * Input box background.
         */
        readonly background?: Hwb;
        /**
         * Input box border.
         */
        readonly border?: Hwb;
        /**
         * Input box foreground.
         */
        readonly foreground?: Hwb;
        /**
         * Input box foreground color for placeholder text.
         */
        readonly placeholderForeground?: Hwb;
    };
    readonly inputOption?: {
        /**
         * Background hover color of options in input fields.
         */
        readonly activeBackground?: Hwb;
        /**
         * Border color of activated options in input fields.
         */
        readonly activeBorder?: Hwb;
        /**
         * Foreground color of activated options in input fields.
         */
        readonly activeForeground?: Hwb;
        /**
         * Background color of activated options in input fields.
         */
        readonly hoverBackground?: Hwb;
    };
    readonly inputValidation?: {
        /**
         * Input validation background color for error severity.
         */
        readonly errorBackground?: Hwb;
        /**
         * Input validation border color for error severity.
         */
        readonly errorBorder?: Hwb;
        /**
         * Input validation foreground color for error severity.
         */
        readonly errorForeground?: Hwb;
        /**
         * Input validation background color for information severity.
         */
        readonly infoBackground?: Hwb;
        /**
         * Input validation border color for information severity.
         */
        readonly infoBorder?: Hwb;
        /**
         * Input validation foreground color for information severity.
         */
        readonly infoForeground?: Hwb;
        /**
         * Input validation background color for warning severity.
         */
        readonly warningBackground?: Hwb;
        /**
         * Input validation border color for warning severity.
         */
        readonly warningBorder?: Hwb;
        /**
         * Input validation foreground color for warning severity.
         */
        readonly warningForeground?: Hwb;
    };
    readonly interactive?: {
        /**
         * The border color for the current interactive code cell when the editor
         * has focus.
         */
        readonly activeCodeBorder?: Hwb;
        /**
         * The border color for the current interactive code cell when the editor
         * does not have focus.
         */
        readonly inactiveCodeBorder?: Hwb;
    };
    readonly keybindingLabel?: {
        /**
         * Keybinding label background color. The keybinding label is used to
         * represent a keyboard shortcut.
         */
        readonly background?: Hwb;
        /**
         * Keybinding label border color. The keybinding label is used to represent
         * a keyboard shortcut.
         */
        readonly border?: Hwb;
        /**
         * Keybinding label border bottom color. The keybinding label is used to
         * represent a keyboard shortcut.
         */
        readonly bottomBorder?: Hwb;
        /**
         * Keybinding label foreground color. The keybinding label is used to
         * represent a keyboard shortcut.
         */
        readonly foreground?: Hwb;
    };
    readonly keybindingTable?: {
        /**
         * Background color for the keyboard shortcuts table header.
         */
        readonly headerBackground?: Hwb;
        /**
         * Background color for the keyboard shortcuts table alternating rows.
         */
        readonly rowsBackground?: Hwb;
    };
    readonly list?: {
        /**
         * List/Tree background color for the selected item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly activeSelectionBackground?: Hwb;
        /**
         * List/Tree foreground color for the selected item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly activeSelectionForeground?: Hwb;
        /**
         * List/Tree icon foreground color for the selected item when the list/tree
         * is active. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly activeSelectionIconForeground?: Hwb;
        /**
         * List/Tree foreground color for items that are deemphasized.
         */
        readonly deemphasizedForeground?: Hwb;
        /**
         * List/Tree drag and drop background when moving items over other items
         * when using the mouse.
         */
        readonly dropBackground?: Hwb;
        /**
         * List/Tree drag and drop border color when moving items between items when
         * using the mouse.
         */
        readonly dropBetweenBackground?: Hwb;
        /**
         * Foreground color of list items containing errors.
         */
        readonly errorForeground?: Hwb;
        /**
         * Background color of the filtered match.
         */
        readonly filterMatchBackground?: Hwb;
        /**
         * Border color of the filtered match.
         */
        readonly filterMatchBorder?: Hwb;
        /**
         * List/Tree outline color for the focused item when the list/tree is active
         * and selected. An active list/tree has keyboard focus, an inactive does
         * not.
         */
        readonly focusAndSelectionOutline?: Hwb;
        /**
         * List/Tree background color for the focused item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly focusBackground?: Hwb;
        /**
         * List/Tree foreground color for the focused item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly focusForeground?: Hwb;
        /**
         * List/Tree foreground color of the match highlights on actively focused
         * items when searching inside the list/tree.
         */
        readonly focusHighlightForeground?: Hwb;
        /**
         * List/Tree outline color for the focused item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly focusOutline?: Hwb;
        /**
         * List/Tree foreground color of the match highlights when searching inside
         * the list/tree.
         */
        readonly highlightForeground?: Hwb;
        /**
         * List/Tree background when hovering over items using the mouse.
         */
        readonly hoverBackground?: Hwb;
        /**
         * List/Tree foreground when hovering over items using the mouse.
         */
        readonly hoverForeground?: Hwb;
        /**
         * List/Tree background color for the focused item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly inactiveFocusBackground?: Hwb;
        /**
         * List/Tree outline color for the focused item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly inactiveFocusOutline?: Hwb;
        /**
         * List/Tree background color for the selected item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly inactiveSelectionBackground?: Hwb;
        /**
         * List/Tree foreground color for the selected item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        readonly inactiveSelectionForeground?: Hwb;
        /**
         * List/Tree icon foreground color for the selected item when the list/tree
         * is inactive. An active list/tree has keyboard focus, an inactive does
         * not.
         */
        readonly inactiveSelectionIconForeground?: Hwb;
        /**
         * List/Tree foreground color for invalid items, for example an unresolved
         * root in explorer.
         */
        readonly invalidItemForeground?: Hwb;
        /**
         * Foreground color of list items containing warnings.
         */
        readonly warningForeground?: Hwb;
    };
    readonly listFilterWidget?: {
        /**
         * Background color of the type filter widget in lists and trees.
         */
        readonly background?: Hwb;
        /**
         * Outline color of the type filter widget in lists and trees, when there
         * are no matches.
         */
        readonly noMatchesOutline?: Hwb;
        /**
         * Outline color of the type filter widget in lists and trees.
         */
        readonly outline?: Hwb;
        /**
         * Shadow color of the type filter widget in lists and trees.
         */
        readonly shadow?: Hwb;
    };
    readonly markdownAlert?: {
        /**
         * Foreground color for caution alerts in markdown.
         */
        readonly 'caution.foreground'?: Hwb;
        /**
         * Foreground color for important alerts in markdown.
         */
        readonly 'important.foreground'?: Hwb;
        /**
         * Foreground color for note alerts in markdown.
         */
        readonly 'note.foreground'?: Hwb;
        /**
         * Foreground color for tip alerts in markdown.
         */
        readonly 'tip.foreground'?: Hwb;
        /**
         * Foreground color for warning alerts in markdown.
         */
        readonly 'warning.foreground'?: Hwb;
    };
    readonly mcpIcon?: {
        /**
         * The icon color for mcp starred.
         */
        readonly starForeground?: Hwb;
    };
    readonly menu?: {
        /**
         * Background color of menu items.
         */
        readonly background?: Hwb;
        /**
         * Border color of menus.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of menu items.
         */
        readonly foreground?: Hwb;
        /**
         * Background color of the selected menu item in menus.
         */
        readonly selectionBackground?: Hwb;
        /**
         * Border color of the selected menu item in menus.
         */
        readonly selectionBorder?: Hwb;
        /**
         * Foreground color of the selected menu item in menus.
         */
        readonly selectionForeground?: Hwb;
        /**
         * Color of a separator menu item in menus.
         */
        readonly separatorBackground?: Hwb;
    };
    readonly menubar?: {
        /**
         * Background color of the selected menu item in the menubar.
         */
        readonly selectionBackground?: Hwb;
        /**
         * Border color of the selected menu item in the menubar.
         */
        readonly selectionBorder?: Hwb;
        /**
         * Foreground color of the selected menu item in the menubar.
         */
        readonly selectionForeground?: Hwb;
    };
    readonly merge?: {
        /**
         * Border color on headers and the splitter in inline merge-conflicts.
         */
        readonly border?: Hwb;
        /**
         * Common ancestor content background in inline merge-conflicts. The color
         * must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly commonContentBackground?: Hwb;
        /**
         * Common ancestor header background in inline merge-conflicts. The color
         * must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly commonHeaderBackground?: Hwb;
        /**
         * Current content background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly currentContentBackground?: Hwb;
        /**
         * Current header background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly currentHeaderBackground?: Hwb;
        /**
         * Incoming content background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly incomingContentBackground?: Hwb;
        /**
         * Incoming header background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly incomingHeaderBackground?: Hwb;
    };
    readonly mergeEditor?: {
        /**
         * The background color for changes.
         */
        readonly 'change.background'?: Hwb;
        /**
         * The background color for word changes.
         */
        readonly 'change.word.background'?: Hwb;
        /**
         * The background color for changes in base.
         */
        readonly 'changeBase.background'?: Hwb;
        /**
         * The background color for word changes in base.
         */
        readonly 'changeBase.word.background'?: Hwb;
        /**
         * The foreground color for changes in input 1.
         */
        readonly 'conflict.handled.minimapOverViewRuler'?: Hwb;
        /**
         * The border color of handled focused conflicts.
         */
        readonly 'conflict.handledFocused.border'?: Hwb;
        /**
         * The border color of handled unfocused conflicts.
         */
        readonly 'conflict.handledUnfocused.border'?: Hwb;
        /**
         * The background color of decorations in input 1.
         */
        readonly 'conflict.input1.background'?: Hwb;
        /**
         * The background color of decorations in input 2.
         */
        readonly 'conflict.input2.background'?: Hwb;
        /**
         * The foreground color for changes in input 1.
         */
        readonly 'conflict.unhandled.minimapOverViewRuler'?: Hwb;
        /**
         * The border color of unhandled focused conflicts.
         */
        readonly 'conflict.unhandledFocused.border'?: Hwb;
        /**
         * The border color of unhandled unfocused conflicts.
         */
        readonly 'conflict.unhandledUnfocused.border'?: Hwb;
        /**
         * The background of the "Conflicting Lines" text.
         */
        readonly 'conflictingLines.background'?: Hwb;
    };
    readonly minimap?: {
        /**
         * Minimap background color.
         */
        readonly background?: Hwb;
        /**
         * Color of pending edit regions in the minimap.
         */
        readonly chatEditHighlight?: Hwb;
        /**
         * Minimap marker color for errors.
         */
        readonly errorHighlight?: Hwb;
        /**
         * Minimap marker color for find matches. In light and dark themes, the
         * default uses the overview ruler search match color at 80% opacity.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchHighlight?: Hwb;
        /**
         * Opacity of foreground elements rendered in the minimap. For example,
         * "#000000c0" will render the elements with 75% opacity.
         */
        readonly foregroundOpacity?: Hwb;
        /**
         * Minimap marker color for infos.
         */
        readonly infoHighlight?: Hwb;
        /**
         * Minimap marker color for the editor selection.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly selectionHighlight?: Hwb;
        /**
         * Minimap marker color for repeating editor selections.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly selectionOccurrenceHighlight?: Hwb;
        /**
         * Minimap marker color for warnings.
         */
        readonly warningHighlight?: Hwb;
    };
    readonly minimapGutter?: {
        /**
         * Minimap gutter background color for lines that are added.
         */
        readonly addedBackground?: Hwb;
        /**
         * Minimap gutter background color for lines that are deleted.
         */
        readonly deletedBackground?: Hwb;
        /**
         * Minimap gutter background color for lines that are modified.
         */
        readonly modifiedBackground?: Hwb;
    };
    readonly minimapSlider?: {
        /**
         * Minimap slider background color when clicked on.
         */
        readonly activeBackground?: Hwb;
        /**
         * Minimap slider background color.
         */
        readonly background?: Hwb;
        /**
         * Minimap slider background color when hovering.
         */
        readonly hoverBackground?: Hwb;
    };
    readonly modernActivityBar?: {
        /**
         * Background color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.activeBackground' is deprecated. Use
         * 'modernActivityBarItem.activeBackground' instead.
         */
        readonly activeBackground?: Hwb;
        /**
         * Foreground color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.activeForeground' is deprecated. Use
         * 'modernActivityBarItem.activeForeground' instead.
         */
        readonly activeForeground?: Hwb;
        /**
         * Background color of the Activity bar in the default side position when
         * the modern UI is enabled.
         */
        readonly background?: Hwb;
        /**
         * Border color of the Activity bar in the default side position when the
         * modern UI is enabled.
         */
        readonly border?: Hwb;
        /**
         * Background color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.hoverBackground' is deprecated. Use
         * 'modernActivityBarItem.hoverBackground' instead.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Foreground color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.hoverForeground' is deprecated. Use
         * 'modernActivityBarItem.hoverForeground' instead.
         */
        readonly hoverForeground?: Hwb;
        /**
         * Background color of the Activity bar in an inactive window when it is in
         * the default side position and the modern UI is enabled.
         */
        readonly inactiveBackground?: Hwb;
    };
    readonly modernActivityBarItem?: {
        /**
         * Background color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         */
        readonly activeBackground?: Hwb;
        /**
         * Foreground color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         */
        readonly activeForeground?: Hwb;
        /**
         * Background color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Foreground color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         */
        readonly hoverForeground?: Hwb;
    };
    readonly modernEditorTab?: {
        /**
         * Opaque background color of tab actions on active editor tabs when the
         * modern tab style is enabled.
         */
        readonly activeActionBackground?: Hwb;
        /**
         * Background color of active editor tabs when the modern tab style is
         * enabled.
         */
        readonly activeBackground?: Hwb;
        /**
         * Foreground color of active editor tabs when the modern tab style is
         * enabled.
         */
        readonly activeForeground?: Hwb;
        /**
         * Opaque background color of tab actions on active editor tabs when
         * hovering and the modern tab style is enabled.
         */
        readonly activeHoverActionBackground?: Hwb;
        /**
         * Background color of active editor tabs when hovering and the modern tab
         * style is enabled.
         */
        readonly activeHoverBackground?: Hwb;
        /**
         * Opaque background color of tab actions on editor tabs when hovering and
         * the modern tab style is enabled.
         */
        readonly hoverActionBackground?: Hwb;
        /**
         * Background color of editor tabs when hovering and the modern tab style is
         * enabled.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Foreground color of editor tabs when hovering and the modern tab style is
         * enabled.
         */
        readonly hoverForeground?: Hwb;
        /**
         * Background color of inactive editor tabs when the modern tab style is
         * enabled.
         */
        readonly inactiveBackground?: Hwb;
        /**
         * Opaque background color of tab actions on selected editor tabs when the
         * modern tab style is enabled.
         */
        readonly selectedActionBackground?: Hwb;
    };
    readonly modernPanel?: {
        /**
         * Border color of the panel surface when the modern UI is enabled.
         */
        readonly border?: Hwb;
    };
    readonly modernSash?: {
        /**
         * Color of the grip handles marking the resizable boundaries between
         * workbench parts when the modern UI is enabled.
         */
        readonly gripForeground?: Hwb;
    };
    readonly modernSideBar?: {
        /**
         * Background color of the primary and secondary side bar surfaces when the
         * modern UI is enabled.
         */
        readonly background?: Hwb;
        /**
         * Border color of the primary and secondary side bar surfaces when the
         * modern UI is enabled.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of the primary and secondary side bar surfaces when the
         * modern UI is enabled.
         */
        readonly foreground?: Hwb;
    };
    readonly modernTab?: {
        /**
         * Background color of active tabs when the modern tab style is enabled.
         */
        readonly activeBackground?: Hwb;
        /**
         * Foreground color of active tabs when the modern tab style is enabled.
         */
        readonly activeForeground?: Hwb;
        /**
         * Background color of tabs when hovering and the modern tab style is
         * enabled.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Foreground color of tabs when hovering and the modern tab style is
         * enabled.
         */
        readonly hoverForeground?: Hwb;
    };
    readonly modernUI?: {
        /**
         * Background color of the shell visible around floating workbench surfaces
         * when the window is inactive and the modern UI is enabled.
         */
        readonly inactiveShellBackground?: Hwb;
        /**
         * Background color of the shell visible around floating workbench surfaces
         * when the modern UI is enabled.
         */
        readonly shellBackground?: Hwb;
    };
    readonly multiDiffEditor?: {
        /**
         * The background color of the multi file diff editor.
         */
        readonly background?: Hwb;
        /**
         * The border color of the multi file diff editor.
         */
        readonly border?: Hwb;
        /**
         * The background color of the diff editor's header.
         */
        readonly headerBackground?: Hwb;
    };
    readonly notebook?: {
        /**
         * The border color for notebook cells.
         */
        readonly cellBorderColor?: Hwb;
        /**
         * Cell editor background color.
         */
        readonly cellEditorBackground?: Hwb;
        /**
         * The background color of a cell when the cell is hovered.
         */
        readonly cellHoverBackground?: Hwb;
        /**
         * The color of the notebook cell insertion indicator.
         */
        readonly cellInsertionIndicator?: Hwb;
        /**
         * The background color of notebook cell status bar items.
         */
        readonly cellStatusBarItemHoverBackground?: Hwb;
        /**
         * The color of the separator in the cell bottom toolbar.
         */
        readonly cellToolbarSeparator?: Hwb;
        /**
         * Notebook background color.
         */
        readonly editorBackground?: Hwb;
        /**
         * The background color of a cell when the cell is focused.
         */
        readonly focusedCellBackground?: Hwb;
        /**
         * The color of the cell's focus indicator borders when the cell is focused.
         */
        readonly focusedCellBorder?: Hwb;
        /**
         * The color of the notebook cell editor border.
         */
        readonly focusedEditorBorder?: Hwb;
        /**
         * The color of the cell's top and bottom border when a cell is focused
         * while the primary focus is outside of the editor.
         */
        readonly inactiveFocusedCellBorder?: Hwb;
        /**
         * The color of the cell's borders when multiple cells are selected.
         */
        readonly inactiveSelectedCellBorder?: Hwb;
        /**
         * The color of the notebook output container background.
         */
        readonly outputContainerBackgroundColor?: Hwb;
        /**
         * The border color of the notebook output container.
         */
        readonly outputContainerBorderColor?: Hwb;
        /**
         * The background color of a cell when the cell is selected.
         */
        readonly selectedCellBackground?: Hwb;
        /**
         * The color of the cell's top and bottom border when the cell is selected
         * but not focused.
         */
        readonly selectedCellBorder?: Hwb;
        /**
         * Background color of highlighted cell.
         */
        readonly symbolHighlightBackground?: Hwb;
    };
    readonly notebookEditorOverviewRuler?: {
        /**
         * The color of the running cell decoration in the notebook editor overview
         * ruler.
         */
        readonly runningCellForeground?: Hwb;
    };
    readonly notebookScrollbarSlider?: {
        /**
         * Notebook scrollbar slider background color when clicked on.
         */
        readonly activeBackground?: Hwb;
        /**
         * Notebook scrollbar slider background color.
         */
        readonly background?: Hwb;
        /**
         * Notebook scrollbar slider background color when hovering.
         */
        readonly hoverBackground?: Hwb;
    };
    readonly notebookStatusErrorIcon?: {
        /**
         * The error icon color of notebook cells in the cell status bar.
         */
        readonly foreground?: Hwb;
    };
    readonly notebookStatusRunningIcon?: {
        /**
         * The running icon color of notebook cells in the cell status bar.
         */
        readonly foreground?: Hwb;
    };
    readonly notebookStatusSuccessIcon?: {
        /**
         * The error icon color of notebook cells in the cell status bar.
         */
        readonly foreground?: Hwb;
    };
    readonly notificationCenter?: {
        /**
         * Notifications center border color. Notifications slide in from the bottom
         * right of the window.
         */
        readonly border?: Hwb;
    };
    readonly notificationCenterHeader?: {
        /**
         * Notifications center header background color. Notifications slide in from
         * the bottom right of the window.
         */
        readonly background?: Hwb;
        /**
         * Notifications center header foreground color. Notifications slide in from
         * the bottom right of the window.
         */
        readonly foreground?: Hwb;
    };
    readonly notificationLink?: {
        /**
         * Notification links foreground color. Notifications slide in from the
         * bottom right of the window.
         */
        readonly foreground?: Hwb;
    };
    readonly notifications?: {
        /**
         * Notifications background color. Notifications slide in from the bottom
         * right of the window.
         */
        readonly background?: Hwb;
        /**
         * Notifications border color separating from other notifications in the
         * notifications center. Notifications slide in from the bottom right of the
         * window.
         */
        readonly border?: Hwb;
        /**
         * Notifications foreground color. Notifications slide in from the bottom
         * right of the window.
         */
        readonly foreground?: Hwb;
    };
    readonly notificationsErrorIcon?: {
        /**
         * The color used for the icon of error notifications. Notifications slide
         * in from the bottom right of the window.
         */
        readonly foreground?: Hwb;
    };
    readonly notificationsInfoIcon?: {
        /**
         * The color used for the icon of info notifications. Notifications slide in
         * from the bottom right of the window.
         */
        readonly foreground?: Hwb;
    };
    readonly notificationsWarningIcon?: {
        /**
         * The color used for the icon of warning notifications. Notifications slide
         * in from the bottom right of the window.
         */
        readonly foreground?: Hwb;
    };
    readonly notificationToast?: {
        /**
         * Notification toast border color. Notifications slide in from the bottom
         * right of the window.
         */
        readonly border?: Hwb;
    };
    readonly outputView?: {
        /**
         * Output view background color.
         */
        readonly background?: Hwb;
    };
    readonly outputViewStickyScroll?: {
        /**
         * Output view sticky scroll background color.
         */
        readonly background?: Hwb;
    };
    readonly panel?: {
        /**
         * Panel background color. Panels are shown below the editor area and
         * contain views like output and integrated terminal.
         */
        readonly background?: Hwb;
        /**
         * Panel border color to separate the panel from the editor. Panels are
         * shown below the editor area and contain views like output and integrated
         * terminal.
         */
        readonly border?: Hwb;
        /**
         * Drag and drop feedback color for the panel titles. Panels are shown below
         * the editor area and contain views like output and integrated terminal.
         */
        readonly dropBorder?: Hwb;
    };
    readonly panelInput?: {
        /**
         * Input box border for inputs in the panel.
         */
        readonly border?: Hwb;
    };
    readonly panelSection?: {
        /**
         * Panel section border color used when multiple views are stacked
         * horizontally in the panel. Panels are shown below the editor area and
         * contain views like output and integrated terminal. Panel sections are
         * views nested within the panels.
         */
        readonly border?: Hwb;
        /**
         * Drag and drop feedback color for the panel sections. The color should
         * have transparency so that the panel sections can still shine through.
         * Panels are shown below the editor area and contain views like output and
         * integrated terminal. Panel sections are views nested within the panels.
         */
        readonly dropBackground?: Hwb;
    };
    readonly panelSectionHeader?: {
        /**
         * Panel section header background color. Panels are shown below the editor
         * area and contain views like output and integrated terminal. Panel
         * sections are views nested within the panels.
         */
        readonly background?: Hwb;
        /**
         * Panel section header border color used when multiple views are stacked
         * vertically in the panel. Panels are shown below the editor area and
         * contain views like output and integrated terminal. Panel sections are
         * views nested within the panels.
         */
        readonly border?: Hwb;
        /**
         * Panel section header foreground color. Panels are shown below the editor
         * area and contain views like output and integrated terminal. Panel
         * sections are views nested within the panels.
         */
        readonly foreground?: Hwb;
    };
    readonly panelStickyScroll?: {
        /**
         * Background color of sticky scroll in the panel.
         */
        readonly background?: Hwb;
        /**
         * Border color of sticky scroll in the panel.
         */
        readonly border?: Hwb;
        /**
         * Shadow color of sticky scroll in the panel.
         */
        readonly shadow?: Hwb;
    };
    readonly panelTitle?: {
        /**
         * Border color for the active panel title. Panels are shown below the
         * editor area and contain views like output and integrated terminal.
         */
        readonly activeBorder?: Hwb;
        /**
         * Title color for the active panel. Panels are shown below the editor area
         * and contain views like output and integrated terminal.
         */
        readonly activeForeground?: Hwb;
        /**
         * Panel title border color on the bottom, separating the title from the
         * views. Panels are shown below the editor area and contain views like
         * output and integrated terminal.
         */
        readonly border?: Hwb;
        /**
         * Border color of connected panel tabs when the modern UI is enabled.
         */
        readonly connectedTabsBorder?: Hwb;
        /**
         * Title color for the inactive panel. Panels are shown below the editor
         * area and contain views like output and integrated terminal.
         */
        readonly inactiveForeground?: Hwb;
    };
    readonly panelTitleBadge?: {
        /**
         * Panel title badge background color. Panels are shown below the editor
         * area and contain views like output and integrated terminal.
         */
        readonly background?: Hwb;
        /**
         * Panel title badge foreground color. Panels are shown below the editor
         * area and contain views like output and integrated terminal.
         */
        readonly foreground?: Hwb;
    };
    readonly peekView?: {
        /**
         * Color of the peek view borders and arrow.
         */
        readonly border?: Hwb;
    };
    readonly peekViewEditor?: {
        /**
         * Background color of the peek view editor.
         */
        readonly background?: Hwb;
        /**
         * Match highlight color in the peek view editor.
         */
        readonly matchHighlightBackground?: Hwb;
        /**
         * Match highlight border in the peek view editor.
         */
        readonly matchHighlightBorder?: Hwb;
    };
    readonly peekViewEditorGutter?: {
        /**
         * Background color of the gutter in the peek view editor.
         */
        readonly background?: Hwb;
    };
    readonly peekViewEditorStickyScroll?: {
        /**
         * Background color of sticky scroll in the peek view editor.
         */
        readonly background?: Hwb;
    };
    readonly peekViewEditorStickyScrollGutter?: {
        /**
         * Background color of the gutter part of sticky scroll in the peek view
         * editor.
         */
        readonly background?: Hwb;
    };
    readonly peekViewResult?: {
        /**
         * Background color of the peek view result list.
         */
        readonly background?: Hwb;
        /**
         * Foreground color for file nodes in the peek view result list.
         */
        readonly fileForeground?: Hwb;
        /**
         * Foreground color for line nodes in the peek view result list.
         */
        readonly lineForeground?: Hwb;
        /**
         * Match highlight color in the peek view result list.
         */
        readonly matchHighlightBackground?: Hwb;
        /**
         * Background color of the selected entry in the peek view result list.
         */
        readonly selectionBackground?: Hwb;
        /**
         * Foreground color of the selected entry in the peek view result list.
         */
        readonly selectionForeground?: Hwb;
    };
    readonly peekViewTitle?: {
        /**
         * Background color of the peek view title area.
         */
        readonly background?: Hwb;
    };
    readonly peekViewTitleDescription?: {
        /**
         * Color of the peek view title info.
         */
        readonly foreground?: Hwb;
    };
    readonly peekViewTitleLabel?: {
        /**
         * Color of the peek view title.
         */
        readonly foreground?: Hwb;
    };
    readonly pickerGroup?: {
        /**
         * Quick picker color for grouping borders.
         */
        readonly border?: Hwb;
        /**
         * Quick picker color for grouping labels.
         */
        readonly foreground?: Hwb;
    };
    readonly ports?: {
        /**
         * The color of the icon for a port that has an associated running process.
         */
        readonly iconRunningProcessForeground?: Hwb;
    };
    readonly problemsErrorIcon?: {
        /**
         * The color used for the problems error icon.
         */
        readonly foreground?: Hwb;
    };
    readonly problemsInfoIcon?: {
        /**
         * The color used for the problems info icon.
         */
        readonly foreground?: Hwb;
    };
    readonly problemsWarningIcon?: {
        /**
         * The color used for the problems warning icon.
         */
        readonly foreground?: Hwb;
    };
    readonly profileBadge?: {
        /**
         * Profile badge background color. The profile badge shows on top of the
         * settings gear icon in the activity bar.
         */
        readonly background?: Hwb;
        /**
         * Profile badge foreground color. The profile badge shows on top of the
         * settings gear icon in the activity bar.
         */
        readonly foreground?: Hwb;
    };
    readonly profiles?: {
        /**
         * The color of the Profiles editor splitview sash border.
         */
        readonly sashBorder?: Hwb;
    };
    readonly progressBar?: {
        /**
         * Background color of the progress bar that can show for long running
         * operations.
         */
        readonly background?: Hwb;
    };
    readonly quickInput?: {
        /**
         * Quick picker background color. The quick picker widget is the container
         * for pickers like the command palette.
         */
        readonly background?: Hwb;
        /**
         * Quick picker foreground color. The quick picker widget is the container
         * for pickers like the command palette.
         */
        readonly foreground?: Hwb;
        /**
         * No description in VS Code.
         *
         * @deprecated Please use quickInputList.focusBackground instead.
         */
        readonly 'list.focusBackground'?: Hwb;
    };
    readonly quickInputList?: {
        /**
         * Quick picker background color for the focused item.
         */
        readonly focusBackground?: Hwb;
        /**
         * Quick picker foreground color for the focused item.
         */
        readonly focusForeground?: Hwb;
        /**
         * Quick picker foreground color of the match highlights on the focused
         * item.
         */
        readonly focusHighlightForeground?: Hwb;
        /**
         * Quick picker icon foreground color for the focused item.
         */
        readonly focusIconForeground?: Hwb;
    };
    readonly quickInputTitle?: {
        /**
         * Quick picker title background color. The quick picker widget is the
         * container for pickers like the command palette.
         */
        readonly background?: Hwb;
    };
    readonly radio?: {
        /**
         * Background color of active radio option.
         */
        readonly activeBackground?: Hwb;
        /**
         * Border color of the active radio option.
         */
        readonly activeBorder?: Hwb;
        /**
         * Foreground color of active radio option.
         */
        readonly activeForeground?: Hwb;
        /**
         * Background color of inactive radio option.
         */
        readonly inactiveBackground?: Hwb;
        /**
         * Border color of the inactive radio option.
         */
        readonly inactiveBorder?: Hwb;
        /**
         * Foreground color of inactive radio option.
         */
        readonly inactiveForeground?: Hwb;
        /**
         * Background color of inactive active radio option when hovering.
         */
        readonly inactiveHoverBackground?: Hwb;
    };
    readonly sash?: {
        /**
         * Border color of active sashes.
         */
        readonly hoverBorder?: Hwb;
    };
    readonly scmGraph?: {
        /**
         * Source control graph foreground color (1).
         */
        readonly foreground1?: Hwb;
        /**
         * Source control graph foreground color (2).
         */
        readonly foreground2?: Hwb;
        /**
         * Source control graph foreground color (3).
         */
        readonly foreground3?: Hwb;
        /**
         * Source control graph foreground color (4).
         */
        readonly foreground4?: Hwb;
        /**
         * Source control graph foreground color (5).
         */
        readonly foreground5?: Hwb;
        /**
         * History item base reference color.
         */
        readonly historyItemBaseRefColor?: Hwb;
        /**
         * History item hover additions foreground color.
         */
        readonly historyItemHoverAdditionsForeground?: Hwb;
        /**
         * History item hover default label background color.
         */
        readonly historyItemHoverDefaultLabelBackground?: Hwb;
        /**
         * History item hover default label foreground color.
         */
        readonly historyItemHoverDefaultLabelForeground?: Hwb;
        /**
         * History item hover deletions foreground color.
         */
        readonly historyItemHoverDeletionsForeground?: Hwb;
        /**
         * History item hover label foreground color.
         */
        readonly historyItemHoverLabelForeground?: Hwb;
        /**
         * History item reference color.
         */
        readonly historyItemRefColor?: Hwb;
        /**
         * History item remote reference color.
         */
        readonly historyItemRemoteRefColor?: Hwb;
    };
    readonly scrollbar?: {
        /**
         * Scrollbar track background color.
         */
        readonly background?: Hwb;
        /**
         * Scrollbar shadow to indicate that the view is scrolled.
         */
        readonly shadow?: Hwb;
    };
    readonly scrollbarSlider?: {
        /**
         * Scrollbar slider background color when clicked on.
         */
        readonly activeBackground?: Hwb;
        /**
         * Scrollbar slider background color.
         */
        readonly background?: Hwb;
        /**
         * Scrollbar slider background color when hovering.
         */
        readonly hoverBackground?: Hwb;
    };
    readonly search?: {
        /**
         * Color of the text in the search viewlet's completion message.
         */
        readonly resultsInfoForeground?: Hwb;
    };
    readonly searchEditor?: {
        /**
         * Color of the Search Editor query matches.
         */
        readonly findMatchBackground?: Hwb;
        /**
         * Border color of the Search Editor query matches.
         */
        readonly findMatchBorder?: Hwb;
        /**
         * Search editor text input box border.
         */
        readonly textInputBorder?: Hwb;
    };
    readonly selection?: {
        /**
         * The background color of text selections in the workbench (e.g. for input
         * fields or text areas). Note that this does not apply to selections within
         * the editor.
         */
        readonly background?: Hwb;
    };
    readonly settings?: {
        /**
         * Settings editor checkbox background.
         */
        readonly checkboxBackground?: Hwb;
        /**
         * Settings editor checkbox border.
         */
        readonly checkboxBorder?: Hwb;
        /**
         * Settings editor checkbox foreground.
         */
        readonly checkboxForeground?: Hwb;
        /**
         * Settings editor dropdown background.
         */
        readonly dropdownBackground?: Hwb;
        /**
         * Settings editor dropdown border.
         */
        readonly dropdownBorder?: Hwb;
        /**
         * Settings editor dropdown foreground.
         */
        readonly dropdownForeground?: Hwb;
        /**
         * Settings editor dropdown list border. This surrounds the options and
         * separates the options from the description.
         */
        readonly dropdownListBorder?: Hwb;
        /**
         * The background color of a settings row when focused.
         */
        readonly focusedRowBackground?: Hwb;
        /**
         * The color of the row's top and bottom border when the row is focused.
         */
        readonly focusedRowBorder?: Hwb;
        /**
         * The color of the header container border.
         */
        readonly headerBorder?: Hwb;
        /**
         * The foreground color for a section header or active title.
         */
        readonly headerForeground?: Hwb;
        /**
         * The color of the modified setting indicator.
         */
        readonly modifiedItemIndicator?: Hwb;
        /**
         * Settings editor number input box background.
         */
        readonly numberInputBackground?: Hwb;
        /**
         * Settings editor number input box border.
         */
        readonly numberInputBorder?: Hwb;
        /**
         * Settings editor number input box foreground.
         */
        readonly numberInputForeground?: Hwb;
        /**
         * The background color of a settings row when hovered.
         */
        readonly rowHoverBackground?: Hwb;
        /**
         * The color of the Settings editor splitview sash border.
         */
        readonly sashBorder?: Hwb;
        /**
         * The foreground color for a section header or hovered title.
         */
        readonly settingsHeaderHoverForeground?: Hwb;
        /**
         * Settings editor text input box background.
         */
        readonly textInputBackground?: Hwb;
        /**
         * Settings editor text input box border.
         */
        readonly textInputBorder?: Hwb;
        /**
         * Settings editor text input box foreground.
         */
        readonly textInputForeground?: Hwb;
    };
    readonly sideBar?: {
        /**
         * Side bar background color. The side bar is the container for views like
         * explorer and search.
         */
        readonly background?: Hwb;
        /**
         * Side bar border color on the side separating to the editor. The side bar
         * is the container for views like explorer and search.
         */
        readonly border?: Hwb;
        /**
         * Drag and drop feedback color for the side bar sections. The color should
         * have transparency so that the side bar sections can still shine through.
         * The side bar is the container for views like explorer and search. Side
         * bar sections are views nested within the side bar.
         */
        readonly dropBackground?: Hwb;
        /**
         * Side bar foreground color. The side bar is the container for views like
         * explorer and search.
         */
        readonly foreground?: Hwb;
    };
    readonly sideBarActivityBarTop?: {
        /**
         * Border color between the activity bar at the top/bottom and the views.
         */
        readonly border?: Hwb;
    };
    readonly sideBarSectionHeader?: {
        /**
         * Side bar section header background color. The side bar is the container
         * for views like explorer and search. Side bar sections are views nested
         * within the side bar.
         */
        readonly background?: Hwb;
        /**
         * Side bar section header border color. The side bar is the container for
         * views like explorer and search. Side bar sections are views nested within
         * the side bar.
         */
        readonly border?: Hwb;
        /**
         * Side bar section header foreground color. The side bar is the container
         * for views like explorer and search. Side bar sections are views nested
         * within the side bar.
         */
        readonly foreground?: Hwb;
    };
    readonly sideBarStickyScroll?: {
        /**
         * Background color of sticky scroll in the side bar.
         */
        readonly background?: Hwb;
        /**
         * Border color of sticky scroll in the side bar.
         */
        readonly border?: Hwb;
        /**
         * Shadow color of sticky scroll in the side bar.
         */
        readonly shadow?: Hwb;
    };
    readonly sideBarTitle?: {
        /**
         * Side bar title background color. The side bar is the container for views
         * like explorer and search.
         */
        readonly background?: Hwb;
        /**
         * Side bar title border color on the bottom, separating the title from the
         * views. The side bar is the container for views like explorer and search.
         */
        readonly border?: Hwb;
        /**
         * Border color of connected tabs in the primary and secondary side bars
         * when the modern UI is enabled.
         */
        readonly connectedTabsBorder?: Hwb;
        /**
         * Side bar title foreground color. The side bar is the container for views
         * like explorer and search.
         */
        readonly foreground?: Hwb;
    };
    readonly sideBySideEditor?: {
        /**
         * Color to separate two editors from each other when shown side by side in
         * an editor group from top to bottom.
         */
        readonly horizontalBorder?: Hwb;
        /**
         * Color to separate two editors from each other when shown side by side in
         * an editor group from left to right.
         */
        readonly verticalBorder?: Hwb;
    };
    readonly simpleFindWidget?: {
        /**
         * Border color of the sash border.
         */
        readonly sashBorder?: Hwb;
    };
    readonly statusBar?: {
        /**
         * Status bar background color when a workspace or folder is opened. The
         * status bar is shown in the bottom of the window.
         */
        readonly background?: Hwb;
        /**
         * Status bar border color separating to the sidebar and editor. The status
         * bar is shown in the bottom of the window.
         */
        readonly border?: Hwb;
        /**
         * Status bar background color when a program is being debugged. The status
         * bar is shown in the bottom of the window.
         */
        readonly debuggingBackground?: Hwb;
        /**
         * Status bar border color separating to the sidebar and editor when a
         * program is being debugged. The status bar is shown in the bottom of the
         * window.
         */
        readonly debuggingBorder?: Hwb;
        /**
         * Status bar foreground color when a program is being debugged. The status
         * bar is shown in the bottom of the window.
         */
        readonly debuggingForeground?: Hwb;
        /**
         * Status bar border color when focused on keyboard navigation. The status
         * bar is shown in the bottom of the window.
         */
        readonly focusBorder?: Hwb;
        /**
         * Status bar foreground color when a workspace or folder is opened. The
         * status bar is shown in the bottom of the window.
         */
        readonly foreground?: Hwb;
        /**
         * Status bar background color when a workspace or folder is opened and the
         * window is inactive. Debugging and other background overrides take
         * precedence. If not set, the current status bar background is used.
         */
        readonly inactiveBackground?: Hwb;
        /**
         * Status bar background color when no folder is opened. The status bar is
         * shown in the bottom of the window.
         */
        readonly noFolderBackground?: Hwb;
        /**
         * Status bar border color separating to the sidebar and editor when no
         * folder is opened. The status bar is shown in the bottom of the window.
         */
        readonly noFolderBorder?: Hwb;
        /**
         * Status bar foreground color when no folder is opened. The status bar is
         * shown in the bottom of the window.
         */
        readonly noFolderForeground?: Hwb;
    };
    readonly statusBarItem?: {
        /**
         * Status bar item background color when clicking. The status bar is shown
         * in the bottom of the window.
         */
        readonly activeBackground?: Hwb;
        /**
         * Status bar item background color when hovering an item that contains two
         * hovers. The status bar is shown in the bottom of the window.
         */
        readonly compactHoverBackground?: Hwb;
        /**
         * Status bar error items background color. Error items stand out from other
         * status bar entries to indicate error conditions. The status bar is shown
         * in the bottom of the window.
         */
        readonly errorBackground?: Hwb;
        /**
         * Status bar error items foreground color. Error items stand out from other
         * status bar entries to indicate error conditions. The status bar is shown
         * in the bottom of the window.
         */
        readonly errorForeground?: Hwb;
        /**
         * Status bar error items background color when hovering. Error items stand
         * out from other status bar entries to indicate error conditions. The
         * status bar is shown in the bottom of the window.
         */
        readonly errorHoverBackground?: Hwb;
        /**
         * Status bar error items foreground color when hovering. Error items stand
         * out from other status bar entries to indicate error conditions. The
         * status bar is shown in the bottom of the window.
         */
        readonly errorHoverForeground?: Hwb;
        /**
         * Status bar item border color when focused on keyboard navigation. The
         * status bar is shown in the bottom of the window.
         */
        readonly focusBorder?: Hwb;
        /**
         * Status bar item background color when hovering. The status bar is shown
         * in the bottom of the window.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Status bar item foreground color when hovering. The status bar is shown
         * in the bottom of the window.
         */
        readonly hoverForeground?: Hwb;
        /**
         * Status bar item background color when the workbench is offline.
         */
        readonly offlineBackground?: Hwb;
        /**
         * Status bar item foreground color when the workbench is offline.
         */
        readonly offlineForeground?: Hwb;
        /**
         * Status bar item background hover color when the workbench is offline.
         */
        readonly offlineHoverBackground?: Hwb;
        /**
         * Status bar item foreground hover color when the workbench is offline.
         */
        readonly offlineHoverForeground?: Hwb;
        /**
         * Status bar prominent items background color. Prominent items stand out
         * from other status bar entries to indicate importance. The status bar is
         * shown in the bottom of the window.
         */
        readonly prominentBackground?: Hwb;
        /**
         * Status bar prominent items foreground color. Prominent items stand out
         * from other status bar entries to indicate importance. The status bar is
         * shown in the bottom of the window.
         */
        readonly prominentForeground?: Hwb;
        /**
         * Status bar prominent items background color when hovering. Prominent
         * items stand out from other status bar entries to indicate importance. The
         * status bar is shown in the bottom of the window.
         */
        readonly prominentHoverBackground?: Hwb;
        /**
         * Status bar prominent items foreground color when hovering. Prominent
         * items stand out from other status bar entries to indicate importance. The
         * status bar is shown in the bottom of the window.
         */
        readonly prominentHoverForeground?: Hwb;
        /**
         * Background color for the remote indicator on the status bar.
         */
        readonly remoteBackground?: Hwb;
        /**
         * Foreground color for the remote indicator on the status bar.
         */
        readonly remoteForeground?: Hwb;
        /**
         * Background color for the remote indicator on the status bar when
         * hovering.
         */
        readonly remoteHoverBackground?: Hwb;
        /**
         * Foreground color for the remote indicator on the status bar when
         * hovering.
         */
        readonly remoteHoverForeground?: Hwb;
        /**
         * Status bar warning items background color. Warning items stand out from
         * other status bar entries to indicate warning conditions. The status bar
         * is shown in the bottom of the window.
         */
        readonly warningBackground?: Hwb;
        /**
         * Status bar warning items foreground color. Warning items stand out from
         * other status bar entries to indicate warning conditions. The status bar
         * is shown in the bottom of the window.
         */
        readonly warningForeground?: Hwb;
        /**
         * Status bar warning items background color when hovering. Warning items
         * stand out from other status bar entries to indicate warning conditions.
         * The status bar is shown in the bottom of the window.
         */
        readonly warningHoverBackground?: Hwb;
        /**
         * Status bar warning items foreground color when hovering. Warning items
         * stand out from other status bar entries to indicate warning conditions.
         * The status bar is shown in the bottom of the window.
         */
        readonly warningHoverForeground?: Hwb;
    };
    readonly surface?: {
        /**
         * Background color of framed container surfaces ("cards"), such as the
         * floating workbench panels in the modern layout.
         */
        readonly background?: Hwb;
        /**
         * Border color of framed container surfaces ("cards"), such as the floating
         * workbench panels in the modern layout.
         */
        readonly border?: Hwb;
        /**
         * Foreground color of framed container surfaces ("cards"), such as the
         * floating workbench panels in the modern layout.
         */
        readonly foreground?: Hwb;
    };
    readonly symbolIcon?: {
        /**
         * The foreground color for array symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly arrayForeground?: Hwb;
        /**
         * The foreground color for boolean symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly booleanForeground?: Hwb;
        /**
         * The foreground color for class symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly classForeground?: Hwb;
        /**
         * The foreground color for color symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly colorForeground?: Hwb;
        /**
         * The foreground color for constant symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly constantForeground?: Hwb;
        /**
         * The foreground color for constructor symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly constructorForeground?: Hwb;
        /**
         * The foreground color for enumerator symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly enumeratorForeground?: Hwb;
        /**
         * The foreground color for enumerator member symbols. These symbols appear
         * in the outline, breadcrumb, and suggest widget.
         */
        readonly enumeratorMemberForeground?: Hwb;
        /**
         * The foreground color for event symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly eventForeground?: Hwb;
        /**
         * The foreground color for field symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly fieldForeground?: Hwb;
        /**
         * The foreground color for file symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly fileForeground?: Hwb;
        /**
         * The foreground color for folder symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly folderForeground?: Hwb;
        /**
         * The foreground color for function symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly functionForeground?: Hwb;
        /**
         * The foreground color for interface symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly interfaceForeground?: Hwb;
        /**
         * The foreground color for key symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly keyForeground?: Hwb;
        /**
         * The foreground color for keyword symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly keywordForeground?: Hwb;
        /**
         * The foreground color for method symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly methodForeground?: Hwb;
        /**
         * The foreground color for module symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly moduleForeground?: Hwb;
        /**
         * The foreground color for namespace symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly namespaceForeground?: Hwb;
        /**
         * The foreground color for null symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly nullForeground?: Hwb;
        /**
         * The foreground color for number symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly numberForeground?: Hwb;
        /**
         * The foreground color for object symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly objectForeground?: Hwb;
        /**
         * The foreground color for operator symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly operatorForeground?: Hwb;
        /**
         * The foreground color for package symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly packageForeground?: Hwb;
        /**
         * The foreground color for property symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly propertyForeground?: Hwb;
        /**
         * The foreground color for reference symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly referenceForeground?: Hwb;
        /**
         * The foreground color for snippet symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly snippetForeground?: Hwb;
        /**
         * The foreground color for string symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly stringForeground?: Hwb;
        /**
         * The foreground color for struct symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly structForeground?: Hwb;
        /**
         * The foreground color for text symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly textForeground?: Hwb;
        /**
         * The foreground color for type parameter symbols. These symbols appear in
         * the outline, breadcrumb, and suggest widget.
         */
        readonly typeParameterForeground?: Hwb;
        /**
         * The foreground color for unit symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly unitForeground?: Hwb;
        /**
         * The foreground color for variable symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        readonly variableForeground?: Hwb;
    };
    readonly tab?: {
        /**
         * Active tab background color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly activeBackground?: Hwb;
        /**
         * Border on the bottom of an active tab. Tabs are the containers for
         * editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly activeBorder?: Hwb;
        /**
         * Border to the top of an active tab. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        readonly activeBorderTop?: Hwb;
        /**
         * Active tab foreground color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly activeForeground?: Hwb;
        /**
         * Border on the top of modified active tabs in an active group. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        readonly activeModifiedBorder?: Hwb;
        /**
         * Border around tabs. Tabs are the containers for editors in the editor
         * area. Multiple tabs can be opened in one editor group. There can be
         * multiple editor groups.
         */
        readonly border?: Hwb;
        /**
         * Color of dividers between tabs.
         */
        readonly divider?: Hwb;
        /**
         * Border between tabs to indicate that a tab can be inserted between two
         * tabs. Tabs are the containers for editors in the editor area. Multiple
         * tabs can be opened in one editor group. There can be multiple editor
         * groups.
         */
        readonly dragAndDropBorder?: Hwb;
        /**
         * Tab background color when hovering. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Border to highlight tabs when hovering. Tabs are the containers for
         * editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly hoverBorder?: Hwb;
        /**
         * Tab foreground color when hovering. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        readonly hoverForeground?: Hwb;
        /**
         * Inactive tab background color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly inactiveBackground?: Hwb;
        /**
         * Inactive tab foreground color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly inactiveForeground?: Hwb;
        /**
         * Border on the top of modified inactive tabs in an active group. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        readonly inactiveModifiedBorder?: Hwb;
        /**
         * Border to separate pinned tabs from other tabs. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        readonly lastPinnedBorder?: Hwb;
        /**
         * Background of a selected tab. Tabs are the containers for editors in the
         * editor area. Multiple tabs can be opened in one editor group. There can
         * be multiple editor groups.
         */
        readonly selectedBackground?: Hwb;
        /**
         * Border to the top of a selected tab. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        readonly selectedBorderTop?: Hwb;
        /**
         * Foreground of a selected tab. Tabs are the containers for editors in the
         * editor area. Multiple tabs can be opened in one editor group. There can
         * be multiple editor groups.
         */
        readonly selectedForeground?: Hwb;
        /**
         * Active tab background color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedActiveBackground?: Hwb;
        /**
         * Border on the bottom of an active tab in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedActiveBorder?: Hwb;
        /**
         * Border to the top of an active tab in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedActiveBorderTop?: Hwb;
        /**
         * Active tab foreground color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedActiveForeground?: Hwb;
        /**
         * Border on the top of modified active tabs in an unfocused group. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        readonly unfocusedActiveModifiedBorder?: Hwb;
        /**
         * Tab background color in an unfocused group when hovering. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedHoverBackground?: Hwb;
        /**
         * Border to highlight tabs in an unfocused group when hovering. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        readonly unfocusedHoverBorder?: Hwb;
        /**
         * Tab foreground color in an unfocused group when hovering. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedHoverForeground?: Hwb;
        /**
         * Inactive tab background color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedInactiveBackground?: Hwb;
        /**
         * Inactive tab foreground color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        readonly unfocusedInactiveForeground?: Hwb;
        /**
         * Border on the top of modified inactive tabs in an unfocused group. Tabs
         * are the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        readonly unfocusedInactiveModifiedBorder?: Hwb;
    };
    readonly terminal?: {
        /**
         * 'Black' ANSI color in the terminal.
         */
        readonly ansiBlack?: Hwb;
        /**
         * 'Blue' ANSI color in the terminal.
         */
        readonly ansiBlue?: Hwb;
        /**
         * 'BrightBlack' ANSI color in the terminal.
         */
        readonly ansiBrightBlack?: Hwb;
        /**
         * 'BrightBlue' ANSI color in the terminal.
         */
        readonly ansiBrightBlue?: Hwb;
        /**
         * 'BrightCyan' ANSI color in the terminal.
         */
        readonly ansiBrightCyan?: Hwb;
        /**
         * 'BrightGreen' ANSI color in the terminal.
         */
        readonly ansiBrightGreen?: Hwb;
        /**
         * 'BrightMagenta' ANSI color in the terminal.
         */
        readonly ansiBrightMagenta?: Hwb;
        /**
         * 'BrightRed' ANSI color in the terminal.
         */
        readonly ansiBrightRed?: Hwb;
        /**
         * 'BrightWhite' ANSI color in the terminal.
         */
        readonly ansiBrightWhite?: Hwb;
        /**
         * 'BrightYellow' ANSI color in the terminal.
         */
        readonly ansiBrightYellow?: Hwb;
        /**
         * 'Cyan' ANSI color in the terminal.
         */
        readonly ansiCyan?: Hwb;
        /**
         * 'Green' ANSI color in the terminal.
         */
        readonly ansiGreen?: Hwb;
        /**
         * 'Magenta' ANSI color in the terminal.
         */
        readonly ansiMagenta?: Hwb;
        /**
         * 'Red' ANSI color in the terminal.
         */
        readonly ansiRed?: Hwb;
        /**
         * 'White' ANSI color in the terminal.
         */
        readonly ansiWhite?: Hwb;
        /**
         * 'Yellow' ANSI color in the terminal.
         */
        readonly ansiYellow?: Hwb;
        /**
         * The background color of the terminal, this allows coloring the terminal
         * differently to the panel.
         */
        readonly background?: Hwb;
        /**
         * The color of the border that separates split panes within the terminal.
         * This defaults to panel.border.
         */
        readonly border?: Hwb;
        /**
         * Background color when dragging on top of terminals. The color should have
         * transparency so that the terminal contents can still shine through.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly dropBackground?: Hwb;
        /**
         * Color of the current search match in the terminal. The color must not be
         * opaque so as not to hide underlying terminal content.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchBackground?: Hwb;
        /**
         * Border color of the current search match in the terminal.
         */
        readonly findMatchBorder?: Hwb;
        /**
         * Color of the other search matches in the terminal. The color must not be
         * opaque so as not to hide underlying terminal content.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        readonly findMatchHighlightBackground?: Hwb;
        /**
         * Border color of the other search matches in the terminal.
         */
        readonly findMatchHighlightBorder?: Hwb;
        /**
         * The foreground color of the terminal.
         */
        readonly foreground?: Hwb;
        /**
         * Highlight below the word for which a hover is shown. The color must not
         * be opaque so as not to hide underlying decorations.
         */
        readonly hoverHighlightBackground?: Hwb;
        /**
         * The selection background color of the terminal when it does not have
         * focus.
         */
        readonly inactiveSelectionBackground?: Hwb;
        /**
         * Foreground color of the terminal initial hint.
         */
        readonly initialHintForeground?: Hwb;
        /**
         * The selection background color of the terminal.
         */
        readonly selectionBackground?: Hwb;
        /**
         * The selection foreground color of the terminal. When this is null the
         * selection foreground will be retained and have the minimum contrast ratio
         * feature applied.
         */
        readonly selectionForeground?: Hwb;
        /**
         * Border on the side of the terminal tab in the panel. This defaults to
         * tab.activeBorder.
         */
        readonly 'tab.activeBorder'?: Hwb;
    };
    readonly terminalCommandDecoration?: {
        /**
         * The default terminal command decoration background color.
         */
        readonly defaultBackground?: Hwb;
        /**
         * The terminal command decoration background color for error commands.
         */
        readonly errorBackground?: Hwb;
        /**
         * The terminal command decoration background color for successful commands.
         */
        readonly successBackground?: Hwb;
    };
    readonly terminalCommandGuide?: {
        /**
         * The foreground color of the terminal command guide that appears to the
         * left of a command and its output on hover.
         */
        readonly foreground?: Hwb;
    };
    readonly terminalCursor?: {
        /**
         * The background color of the terminal cursor. Allows customizing the color
         * of a character overlapped by a block cursor.
         */
        readonly background?: Hwb;
        /**
         * The foreground color of the terminal cursor.
         */
        readonly foreground?: Hwb;
    };
    readonly terminalOverviewRuler?: {
        /**
         * The overview ruler left-side border color.
         */
        readonly border?: Hwb;
        /**
         * The overview ruler cursor color.
         */
        readonly cursorForeground?: Hwb;
        /**
         * Overview ruler marker color for find matches in the terminal.
         */
        readonly findMatchForeground?: Hwb;
    };
    readonly terminalStickyScroll?: {
        /**
         * The background color of the sticky scroll overlay in the terminal.
         */
        readonly background?: Hwb;
        /**
         * The border of the sticky scroll overlay in the terminal.
         */
        readonly border?: Hwb;
    };
    readonly terminalStickyScrollHover?: {
        /**
         * The background color of the sticky scroll overlay in the terminal when
         * hovered.
         */
        readonly background?: Hwb;
    };
    readonly terminalSymbolIcon?: {
        /**
         * The foreground color for an alias icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly aliasForeground?: Hwb;
        /**
         * The foreground color for an argument icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly argumentForeground?: Hwb;
        /**
         * The foreground color for a branch icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly branchForeground?: Hwb;
        /**
         * The foreground color for a commit icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly commitForeground?: Hwb;
        /**
         * The foreground color for a file icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly fileForeground?: Hwb;
        /**
         * The foreground color for an flag icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly flagForeground?: Hwb;
        /**
         * The foreground color for a folder icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly folderForeground?: Hwb;
        /**
         * The foreground color for an inline suggestion icon. These icons will
         * appear in the terminal suggest widget.
         */
        readonly inlineSuggestionForeground?: Hwb;
        /**
         * The foreground color for a method icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly methodForeground?: Hwb;
        /**
         * The foreground color for an option icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly optionForeground?: Hwb;
        /**
         * The foreground color for an enum member icon. These icons will appear in
         * the terminal suggest widget.
         */
        readonly optionValueForeground?: Hwb;
        /**
         * The foreground color for a completed pull request icon. These icons will
         * appear in the terminal suggest widget.
         */
        readonly pullRequestDoneForeground?: Hwb;
        /**
         * The foreground color for a pull request icon. These icons will appear in
         * the terminal suggest widget.
         */
        readonly pullRequestForeground?: Hwb;
        /**
         * The foreground color for a remote icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly remoteForeground?: Hwb;
        /**
         * The foreground color for a stash icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly stashForeground?: Hwb;
        /**
         * The foreground color for a symbolic link file icon. These icons will
         * appear in the terminal suggest widget.
         */
        readonly symbolicLinkFileForeground?: Hwb;
        /**
         * The foreground color for a symbolic link folder icon. These icons will
         * appear in the terminal suggest widget.
         */
        readonly symbolicLinkFolderForeground?: Hwb;
        /**
         * The foreground color for a plaintext suggestion. These icons will appear
         * in the terminal suggest widget.
         */
        readonly symbolText?: Hwb;
        /**
         * The foreground color for a tag icon. These icons will appear in the
         * terminal suggest widget.
         */
        readonly tagForeground?: Hwb;
    };
    readonly testing?: {
        /**
         * Background for the badge indicating execution count.
         */
        readonly coverCountBadgeBackground?: Hwb;
        /**
         * Foreground for the badge indicating execution count.
         */
        readonly coverCountBadgeForeground?: Hwb;
        /**
         * Background color of text that was covered.
         */
        readonly coveredBackground?: Hwb;
        /**
         * Border color of text that was covered.
         */
        readonly coveredBorder?: Hwb;
        /**
         * Gutter color of regions where code was covered.
         */
        readonly coveredGutterBackground?: Hwb;
        /**
         * Minimap color of regions where code was covered.
         */
        readonly coveredMinimapBackground?: Hwb;
        /**
         * Color for the 'Errored' icon in the test explorer.
         */
        readonly iconErrored?: Hwb;
        /**
         * Retired color for the 'Errored' icon in the test explorer.
         */
        readonly 'iconErrored.retired'?: Hwb;
        /**
         * Color for the 'failed' icon in the test explorer.
         */
        readonly iconFailed?: Hwb;
        /**
         * Retired color for the 'failed' icon in the test explorer.
         */
        readonly 'iconFailed.retired'?: Hwb;
        /**
         * Color for the 'passed' icon in the test explorer.
         */
        readonly iconPassed?: Hwb;
        /**
         * Retired color for the 'passed' icon in the test explorer.
         */
        readonly 'iconPassed.retired'?: Hwb;
        /**
         * Color for the 'Queued' icon in the test explorer.
         */
        readonly iconQueued?: Hwb;
        /**
         * Retired color for the 'Queued' icon in the test explorer.
         */
        readonly 'iconQueued.retired'?: Hwb;
        /**
         * Color for the 'Skipped' icon in the test explorer.
         */
        readonly iconSkipped?: Hwb;
        /**
         * Retired color for the 'Skipped' icon in the test explorer.
         */
        readonly 'iconSkipped.retired'?: Hwb;
        /**
         * Color for the 'Unset' icon in the test explorer.
         */
        readonly iconUnset?: Hwb;
        /**
         * Retired color for the 'Unset' icon in the test explorer.
         */
        readonly 'iconUnset.retired'?: Hwb;
        /**
         * Background color of test error messages shown inline in the editor.
         */
        readonly 'message.error.badgeBackground'?: Hwb;
        /**
         * Border color of test error messages shown inline in the editor.
         */
        readonly 'message.error.badgeBorder'?: Hwb;
        /**
         * Text color of test error messages shown inline in the editor.
         */
        readonly 'message.error.badgeForeground'?: Hwb;
        /**
         * Margin color beside error messages shown inline in the editor.
         */
        readonly 'message.error.lineBackground'?: Hwb;
        /**
         * Text color of test info messages shown inline in the editor.
         */
        readonly 'message.info.decorationForeground'?: Hwb;
        /**
         * Margin color beside info messages shown inline in the editor.
         */
        readonly 'message.info.lineBackground'?: Hwb;
        /**
         * Color of the peek view borders and arrow when peeking a logged message.
         */
        readonly messagePeekBorder?: Hwb;
        /**
         * Color of the peek view borders and arrow when peeking a logged message.
         */
        readonly messagePeekHeaderBackground?: Hwb;
        /**
         * Color of the peek view borders and arrow.
         */
        readonly peekBorder?: Hwb;
        /**
         * Color of the peek view borders and arrow.
         */
        readonly peekHeaderBackground?: Hwb;
        /**
         * Color for 'run' icons in the editor.
         */
        readonly runAction?: Hwb;
        /**
         * Background color of text that was not covered.
         */
        readonly uncoveredBackground?: Hwb;
        /**
         * Border color of text that was not covered.
         */
        readonly uncoveredBorder?: Hwb;
        /**
         * Background of the widget shown for an uncovered branch.
         */
        readonly uncoveredBranchBackground?: Hwb;
        /**
         * Gutter color of regions where code not covered.
         */
        readonly uncoveredGutterBackground?: Hwb;
        /**
         * Minimap color of regions where code was not covered.
         */
        readonly uncoveredMinimapBackground?: Hwb;
    };
    readonly textBlockQuote?: {
        /**
         * Background color for block quotes in text.
         */
        readonly background?: Hwb;
        /**
         * Border color for block quotes in text.
         */
        readonly border?: Hwb;
    };
    readonly textCodeBlock?: {
        /**
         * Background color for code blocks in text.
         */
        readonly background?: Hwb;
    };
    readonly textLink?: {
        /**
         * Foreground color for links in text when clicked on and on mouse hover.
         */
        readonly activeForeground?: Hwb;
        /**
         * Foreground color for links in text.
         */
        readonly foreground?: Hwb;
    };
    readonly textPreformat?: {
        /**
         * Background color for preformatted text segments.
         */
        readonly background?: Hwb;
        /**
         * Border color for preformatted text segments.
         */
        readonly border?: Hwb;
        /**
         * Foreground color for preformatted text segments.
         */
        readonly foreground?: Hwb;
    };
    readonly textSeparator?: {
        /**
         * Color for text separators.
         */
        readonly foreground?: Hwb;
    };
    readonly titleBar?: {
        /**
         * Title bar background when the window is active.
         */
        readonly activeBackground?: Hwb;
        /**
         * Title bar foreground when the window is active.
         */
        readonly activeForeground?: Hwb;
        /**
         * Title bar border color.
         */
        readonly border?: Hwb;
        /**
         * Title bar background when the window is inactive.
         */
        readonly inactiveBackground?: Hwb;
        /**
         * Title bar foreground when the window is inactive.
         */
        readonly inactiveForeground?: Hwb;
    };
    readonly toolbar?: {
        /**
         * Toolbar background when holding the mouse over actions.
         */
        readonly activeBackground?: Hwb;
        /**
         * Toolbar background when hovering over actions using the mouse.
         */
        readonly hoverBackground?: Hwb;
        /**
         * Toolbar outline when hovering over actions using the mouse.
         */
        readonly hoverOutline?: Hwb;
    };
    readonly tree?: {
        /**
         * Tree stroke color for the indentation guides that are not active.
         */
        readonly inactiveIndentGuidesStroke?: Hwb;
        /**
         * Tree stroke color for the indentation guides.
         */
        readonly indentGuidesStroke?: Hwb;
        /**
         * Table border color between columns.
         */
        readonly tableColumnsBorder?: Hwb;
        /**
         * Background color for odd table rows.
         */
        readonly tableOddRowsBackground?: Hwb;
    };
    readonly walkthrough?: {
        /**
         * Foreground color of the heading of each walkthrough step.
         */
        readonly 'stepTitle.foreground'?: Hwb;
    };
    readonly walkThrough?: {
        /**
         * Background color for the embedded editors on the Interactive Playground.
         */
        readonly embeddedEditorBackground?: Hwb;
    };
    readonly welcomePage?: {
        /**
         * Background color for the Welcome page.
         */
        readonly background?: Hwb;
        /**
         * Foreground color for the Welcome page progress bars.
         */
        readonly 'progress.background'?: Hwb;
        /**
         * Background color for the Welcome page progress bars.
         */
        readonly 'progress.foreground'?: Hwb;
        /**
         * Background color for the tiles on the Welcome page.
         */
        readonly tileBackground?: Hwb;
        /**
         * Border color for the tiles on the Welcome page.
         */
        readonly tileBorder?: Hwb;
        /**
         * Hover background color for the tiles on the Welcome.
         */
        readonly tileHoverBackground?: Hwb;
    };
    readonly widget?: {
        /**
         * Border color of widgets such as find/replace inside the editor.
         */
        readonly border?: Hwb;
        /**
         * Shadow color of widgets such as find/replace inside the editor.
         */
        readonly shadow?: Hwb;
    };
    readonly window?: {
        /**
         * The color used for the border of the window when it is active on macOS or
         * Linux. Requires custom title bar style and custom or hidden window
         * controls on Linux.
         */
        readonly activeBorder?: Hwb;
        /**
         * The color used for the border of the window when it is inactive on macOS
         * or Linux. Requires custom title bar style and custom or hidden window
         * controls on Linux.
         */
        readonly inactiveBorder?: Hwb;
    };
};
