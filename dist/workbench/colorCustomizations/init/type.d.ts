import type { Hwb } from '../../../hwb/class.ts';
export type WorkbenchColorCustomizationsInit = Readonly<{
    /**
     * An extra border around active elements to separate them from others for
     * greater contrast.
     */
    contrastActiveBorder?: Hwb;
    /**
     * An extra border around elements to separate them from others for greater
     * contrast.
     */
    contrastBorder?: Hwb;
    /**
     * Foreground color for description text providing additional information, for
     * example for a label.
     */
    descriptionForeground?: Hwb;
    /**
     * Overall foreground for disabled elements. This color is only used if not
     * overridden by a component.
     */
    disabledForeground?: Hwb;
    /**
     * Overall foreground color for error messages. This color is only used if not
     * overridden by a component.
     */
    errorForeground?: Hwb;
    /**
     * Overall border color for focused elements. This color is only used if not
     * overridden by a component.
     */
    focusBorder?: Hwb;
    /**
     * Overall foreground color. This color is only used if not overridden by a
     * component.
     */
    foreground?: Hwb;
    /**
     * Highest-contrast foreground color, intended for text or icons that need
     * maximum legibility across various backgrounds. This color is only used if
     * not overridden by a component.
     */
    strongForeground?: Hwb;
    actionBar?: Readonly<{
        /**
         * Background color for toggled action items in action bar.
         */
        toggledBackground?: Hwb;
    }>;
    activeSessionView?: Readonly<{
        /**
         * Background color of an active session view in the agent sessions window.
         */
        background?: Hwb;
        /**
         * Foreground color of an active session view in the agent sessions window.
         */
        foreground?: Hwb;
    }>;
    activityBar?: Readonly<{
        /**
         * Activity bar background color for the active item. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        activeBackground?: Hwb;
        /**
         * Activity bar border color for the active item. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        activeBorder?: Hwb;
        /**
         * Activity bar focus border color for the active item. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        activeFocusBorder?: Hwb;
        /**
         * Activity bar background color. The activity bar is showing on the far
         * left or right and allows to switch between views of the side bar.
         */
        background?: Hwb;
        /**
         * Activity bar border color separating to the side bar. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        border?: Hwb;
        /**
         * Drag and drop feedback color for the activity bar items. The activity bar
         * is showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        dropBorder?: Hwb;
        /**
         * Activity bar item foreground color when it is active. The activity bar is
         * showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        foreground?: Hwb;
        /**
         * Activity bar item foreground color when it is inactive. The activity bar
         * is showing on the far left or right and allows to switch between views of
         * the side bar.
         */
        inactiveForeground?: Hwb;
    }>;
    activityBarBadge?: Readonly<{
        /**
         * Activity notification badge background color. The activity bar is showing
         * on the far left or right and allows to switch between views of the side
         * bar.
         */
        background?: Hwb;
        /**
         * Activity notification badge foreground color. The activity bar is showing
         * on the far left or right and allows to switch between views of the side
         * bar.
         */
        foreground?: Hwb;
    }>;
    activityBarTop?: Readonly<{
        /**
         * Background color for the active item in the Activity bar when it is on
         * top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        activeBackground?: Hwb;
        /**
         * Focus border color for the active item in the Activity bar when it is on
         * top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        activeBorder?: Hwb;
        /**
         * Background color of the activity bar when set to top / bottom.
         */
        background?: Hwb;
        /**
         * Drag and drop feedback color for the items in the Activity bar when it is
         * on top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        dropBorder?: Hwb;
        /**
         * Active foreground color of the item in the Activity bar when it is on top
         * / bottom. The activity allows to switch between views of the side bar.
         */
        foreground?: Hwb;
        /**
         * Inactive foreground color of the item in the Activity bar when it is on
         * top / bottom. The activity allows to switch between views of the side
         * bar.
         */
        inactiveForeground?: Hwb;
    }>;
    activityErrorBadge?: Readonly<{
        /**
         * Background color of the error activity badge.
         */
        background?: Hwb;
        /**
         * Foreground color of the error activity badge.
         */
        foreground?: Hwb;
    }>;
    activityWarningBadge?: Readonly<{
        /**
         * Background color of the warning activity badge.
         */
        background?: Hwb;
        /**
         * Foreground color of the warning activity badge.
         */
        foreground?: Hwb;
    }>;
    agentFeedbackEditorWidget?: Readonly<{
        /**
         * Background color of the agent feedback widget shown in the editor.
         */
        background?: Hwb;
        /**
         * Border color of the agent feedback widget shown in the editor.
         */
        border?: Hwb;
    }>;
    agentFeedbackInputWidget?: Readonly<{
        /**
         * Border color of the agent feedback input widget shown in the editor.
         */
        border?: Hwb;
    }>;
    agents?: Readonly<{
        /**
         * Background color of the agent sessions window shell and gradient base.
         */
        background?: Hwb;
    }>;
    agentsActivityBar?: Readonly<{
        /**
         * Background color of the docked Session Activity Bar in the Agents window.
         */
        background?: Hwb;
        /**
         * Border color of the docked Session Activity Bar in the Agents window.
         */
        border?: Hwb;
    }>;
    agentsBadge?: Readonly<{
        /**
         * Background color of badges in the agent sessions window.
         */
        background?: Hwb;
        /**
         * Foreground color of badges in the agent sessions window.
         */
        foreground?: Hwb;
    }>;
    agentsBottomPanel?: Readonly<{
        /**
         * Border color of the bottom panel in the agent sessions window.
         */
        border?: Hwb;
    }>;
    agentsCard?: Readonly<{
        /**
         * Border color of the floating content card (sessions grid and custom view
         * grid) in the agent sessions window.
         */
        border?: Hwb;
    }>;
    agentsChatInput?: Readonly<{
        /**
         * Background color of the chat input field in the agent sessions window.
         */
        background?: Hwb;
        /**
         * Border color of the chat input field in the agent sessions window.
         */
        border?: Hwb;
        /**
         * Border color of the chat input field when focused in the agent sessions
         * window.
         */
        focusBorder?: Hwb;
        /**
         * Foreground color of the chat input field in the agent sessions window.
         */
        foreground?: Hwb;
        /**
         * Placeholder text color in the chat input field in the agent sessions
         * window.
         */
        placeholderForeground?: Hwb;
    }>;
    agentsCIBanner?: Readonly<{
        /**
         * Border color of the banner shown above the chat input when a pull request
         * has failing checks. Its background is a tint of this color.
         */
        border?: Hwb;
        /**
         * Background color of the primary action, such as Fix Checks, in the banner
         * shown when a pull request has failing checks.
         */
        buttonBackground?: Hwb;
        /**
         * Foreground color of the primary action, such as Fix Checks, in the banner
         * shown when a pull request has failing checks.
         */
        buttonForeground?: Hwb;
        /**
         * Background color of the primary action, such as Fix Checks, when hovered
         * in the banner shown when a pull request has failing checks.
         */
        buttonHoverBackground?: Hwb;
        /**
         * Icon color of the banner shown above the chat input when a pull request
         * has failing checks.
         */
        iconForeground?: Hwb;
    }>;
    agentsDetail?: Readonly<{
        /**
         * Background color of the docked details pane in the agent sessions window.
         */
        background?: Hwb;
    }>;
    agentSessionNeedsInput?: Readonly<{
        /**
         * Foreground color of agent session indicators that need input, including
         * row markers in high contrast themes.
         */
        foreground?: Hwb;
    }>;
    agentSessionReadIndicator?: Readonly<{
        /**
         * Foreground color for the read indicator in an agent session.
         */
        foreground?: Hwb;
    }>;
    agentSessionSelectedBadge?: Readonly<{
        /**
         * Border color for the badges in selected agent session items.
         */
        border?: Hwb;
    }>;
    agentSessionSelectedUnfocusedBadge?: Readonly<{
        /**
         * Border color for the badges in selected agent session items when the view
         * is unfocused.
         */
        border?: Hwb;
    }>;
    agentsGradient?: Readonly<{
        /**
         * Tint color used in the background gradient of the agent sessions window
         * shell.
         */
        tintColor?: Hwb;
    }>;
    agentsNewSessionButton?: Readonly<{
        /**
         * Background color of the New Session button in the agent sessions sidebar.
         */
        background?: Hwb;
        /**
         * Border color of the New Session button in the agent sessions sidebar.
         */
        border?: Hwb;
        /**
         * Foreground color of the New Session button in the agent sessions sidebar.
         */
        foreground?: Hwb;
        /**
         * Background color of the New Session button when hovered in the agent
         * sessions sidebar.
         */
        hoverBackground?: Hwb;
    }>;
    agentsPanel?: Readonly<{
        /**
         * Background color of the card panels (chat, files, terminal) in the agent
         * sessions window.
         */
        background?: Hwb;
        /**
         * Border color of the card panels (chat, files, terminal) in the agent
         * sessions window.
         */
        border?: Hwb;
        /**
         * Foreground color of the card panels (chat, files, terminal) in the agent
         * sessions window.
         */
        foreground?: Hwb;
    }>;
    agentStatusIndicator?: Readonly<{
        /**
         * Background color of the agent status indicator in the titlebar.
         */
        background?: Hwb;
    }>;
    agentsUnreadBadge?: Readonly<{
        /**
         * Background color of the unread sessions count badge on the sidebar
         * toggle.
         */
        background?: Hwb;
        /**
         * Foreground color of the unread sessions count badge on the sidebar
         * toggle.
         */
        foreground?: Hwb;
    }>;
    agentsUpdateButton?: Readonly<{
        /**
         * Background color of the update button when download is complete in the
         * agent sessions window.
         */
        downloadedBackground?: Hwb;
        /**
         * Background color of the update button to show download progress in the
         * agent sessions window.
         */
        downloadingBackground?: Hwb;
    }>;
    agentsVoice?: Readonly<{
        /**
         * Background color for the speaking voice state row highlight.
         */
        speakingBackground?: Hwb;
        /**
         * Color for the speaking/active voice state indicator.
         */
        speakingForeground?: Hwb;
    }>;
    agentsWindowGraphic?: Readonly<{
        /**
         * Orange used for a project and for code in the graphic that explains the
         * Agents window on the Welcome page.
         */
        orange?: Hwb;
    }>;
    badge?: Readonly<{
        /**
         * Badge background color. Badges are small information labels, e.g. for
         * search results count.
         */
        background?: Hwb;
        /**
         * Badge foreground color. Badges are small information labels, e.g. for
         * search results count.
         */
        foreground?: Hwb;
    }>;
    banner?: Readonly<{
        /**
         * Banner background color. The banner is shown under the title bar of the
         * window.
         */
        background?: Hwb;
        /**
         * Banner foreground color. The banner is shown under the title bar of the
         * window.
         */
        foreground?: Hwb;
        /**
         * Banner icon color. The banner is shown under the title bar of the window.
         */
        iconForeground?: Hwb;
    }>;
    breadcrumb?: Readonly<{
        /**
         * Color of selected breadcrumb items.
         */
        activeSelectionForeground?: Hwb;
        /**
         * Background color of breadcrumb items.
         */
        background?: Hwb;
        /**
         * Color of focused breadcrumb items.
         */
        focusForeground?: Hwb;
        /**
         * Color of focused breadcrumb items.
         */
        foreground?: Hwb;
    }>;
    breadcrumbPicker?: Readonly<{
        /**
         * Background color of breadcrumb item picker.
         */
        background?: Hwb;
    }>;
    browser?: Readonly<{
        /**
         * Border color for integrated browser pages.
         */
        border?: Hwb;
    }>;
    button?: Readonly<{
        /**
         * Button background color.
         */
        background?: Hwb;
        /**
         * Button border color.
         */
        border?: Hwb;
        /**
         * Button foreground color.
         */
        foreground?: Hwb;
        /**
         * Button background color when hovering.
         */
        hoverBackground?: Hwb;
        /**
         * Secondary button background color.
         */
        secondaryBackground?: Hwb;
        /**
         * Secondary button border color.
         */
        secondaryBorder?: Hwb;
        /**
         * Secondary button foreground color.
         */
        secondaryForeground?: Hwb;
        /**
         * Secondary button background color when hovering.
         */
        secondaryHoverBackground?: Hwb;
        /**
         * Button separator color.
         */
        separator?: Hwb;
    }>;
    chart?: Readonly<{
        /**
         * Axis color for the chart.
         */
        axis?: Hwb;
        /**
         * Guide line for the chart.
         */
        guide?: Hwb;
        /**
         * Line color for the chart.
         */
        line?: Hwb;
    }>;
    charts?: Readonly<{
        /**
         * The blue color used in chart visualizations.
         */
        blue?: Hwb;
        /**
         * The foreground color used in charts.
         */
        foreground?: Hwb;
        /**
         * The green color used in chart visualizations.
         */
        green?: Hwb;
        /**
         * The color used for horizontal lines in charts.
         */
        lines?: Hwb;
        /**
         * The orange color used in chart visualizations.
         */
        orange?: Hwb;
        /**
         * The purple color used in chart visualizations.
         */
        purple?: Hwb;
        /**
         * The red color used in chart visualizations.
         */
        red?: Hwb;
        /**
         * The yellow color used in chart visualizations.
         */
        yellow?: Hwb;
    }>;
    chat?: Readonly<{
        /**
         * The background color of a chat avatar.
         */
        avatarBackground?: Hwb;
        /**
         * The foreground color of a chat avatar.
         */
        avatarForeground?: Hwb;
        /**
         * Chat checkpoint separator color.
         */
        checkpointSeparator?: Hwb;
        /**
         * Accent color of the glow shown on the microphone while dictation is
         * listening.
         */
        dictationActiveMicGlow?: Hwb;
        /**
         * The foreground color of a chat edited file in the edited file list.
         */
        editedFileForeground?: Hwb;
        /**
         * Background color of the current search match in a chat transcript.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchBackground?: Hwb;
        /**
         * Background color of the other search matches in a chat transcript. The
         * color must not be opaque so as not to hide underlying content.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchHighlightBackground?: Hwb;
        /**
         * End color of the gradient border of the Copilot Fusion badge (discount or
         * Recommended) in the model picker.
         */
        fusionBadgeGradientEnd?: Hwb;
        /**
         * Start color of the gradient border of the Copilot Fusion badge (discount
         * or Recommended) in the model picker.
         */
        fusionBadgeGradientStart?: Hwb;
        /**
         * Accent color of the animated chat input border shown while a request is
         * in flight.
         */
        inputWorkingBorderColor1?: Hwb;
        /**
         * Unused secondary chat input accent color.
         *
         * @deprecated This color is no longer used. Use
         * 'chat.inputWorkingBorderColor1' to customize the animated chat input
         * border.
         */
        inputWorkingBorderColor2?: Hwb;
        /**
         * Unused tertiary chat input accent color.
         *
         * @deprecated This color is no longer used. Use
         * 'chat.inputWorkingBorderColor1' to customize the animated chat input
         * border.
         */
        inputWorkingBorderColor3?: Hwb;
        /**
         * Foreground color of lines added in chat code block pill.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        linesAddedForeground?: Hwb;
        /**
         * Foreground color of lines removed in chat code block pill.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        linesRemovedForeground?: Hwb;
        /**
         * Foreground color for MCP server compatibility warnings.
         */
        mcpCompatibilityWarningForeground?: Hwb;
        /**
         * The background color of a chat request.
         */
        requestBackground?: Hwb;
        /**
         * The border color of a chat request.
         */
        requestBorder?: Hwb;
        /**
         * Background color of the chat request bubble.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        requestBubbleBackground?: Hwb;
        /**
         * Background color of the chat request bubble on hover.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        requestBubbleHoverBackground?: Hwb;
        /**
         * Border color of code blocks within the chat request bubble.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        requestCodeBorder?: Hwb;
        /**
         * Border color of a Chat Editor with a request in progress.
         */
        'sessionStateIndicator.inProgressBorder'?: Hwb;
        /**
         * Border color of a Chat Editor that needs attention.
         */
        'sessionStateIndicator.needsInputBorder'?: Hwb;
        /**
         * Border color of a Chat Editor with an unvisited completion.
         */
        'sessionStateIndicator.unvisitedBorder'?: Hwb;
        /**
         * The background color of a chat slash command.
         */
        slashCommandBackground?: Hwb;
        /**
         * The foreground color of a chat slash command.
         */
        slashCommandForeground?: Hwb;
        /**
         * The background color of status elements in chat.
         */
        statusBackground?: Hwb;
        /**
         * Shimmer highlight for thinking/working labels.
         */
        thinkingShimmer?: Hwb;
        /**
         * Base accent for the connected Voice Mode ambient glow.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        voiceGlowBaseColor?: Hwb;
        /**
         * Accent color of the Voice Mode glow while connected, including listening
         * and speaking. Derived from chat.voiceGlowBaseColor when unset.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        voiceListeningGlow?: Hwb;
        /**
         * Unused speaking accent color.
         *
         * Needs transparency: an opaque value hides what lies under it.
         *
         * @deprecated This color is no longer used. Use 'chat.voiceListeningGlow'
         * to customize the connected Voice Mode glow.
         */
        voiceSpeakingGlow?: Hwb;
        /**
         * Foreground color of the Insiders VS Code icon in the chat working
         * progress indicator.
         */
        workingProgressInsidersIconForeground?: Hwb;
        /**
         * Foreground color of the Stable VS Code icon in the chat working progress
         * indicator.
         */
        workingProgressStableIconForeground?: Hwb;
    }>;
    checkbox?: Readonly<{
        /**
         * Background color of checkbox widget.
         */
        background?: Hwb;
        /**
         * Border color of checkbox widget.
         */
        border?: Hwb;
        /**
         * Background of a disabled checkbox.
         */
        'disabled.background'?: Hwb;
        /**
         * Foreground of a disabled checkbox.
         */
        'disabled.foreground'?: Hwb;
        /**
         * Foreground color of checkbox widget.
         */
        foreground?: Hwb;
        /**
         * Background color of checkbox widget when the element it's in is selected.
         */
        selectBackground?: Hwb;
        /**
         * Border color of checkbox widget when the element it's in is selected.
         */
        selectBorder?: Hwb;
    }>;
    commandCenter?: Readonly<{
        /**
         * Active background color of the command center.
         */
        activeBackground?: Hwb;
        /**
         * Active border color of the command center.
         */
        activeBorder?: Hwb;
        /**
         * Active foreground color of the command center.
         */
        activeForeground?: Hwb;
        /**
         * Background color of the command center.
         */
        background?: Hwb;
        /**
         * Border color of the command center.
         */
        border?: Hwb;
        /**
         * Command center background color when a program is being debugged.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        debuggingBackground?: Hwb;
        /**
         * Foreground color of the command center.
         */
        foreground?: Hwb;
        /**
         * Border color of the command center when the window is inactive.
         */
        inactiveBorder?: Hwb;
        /**
         * Foreground color of the command center when the window is inactive.
         */
        inactiveForeground?: Hwb;
    }>;
    commentsView?: Readonly<{
        /**
         * Icon color for resolved comments.
         */
        resolvedIcon?: Hwb;
        /**
         * Icon color for unresolved comments.
         */
        unresolvedIcon?: Hwb;
    }>;
    confetti?: Readonly<{
        /**
         * The first color used in confetti animations.
         */
        color1?: Hwb;
        /**
         * The second color used in confetti animations.
         */
        color2?: Hwb;
        /**
         * The third color used in confetti animations.
         */
        color3?: Hwb;
        /**
         * The fourth color used in confetti animations.
         */
        color4?: Hwb;
        /**
         * The fifth color used in confetti animations.
         */
        color5?: Hwb;
        /**
         * The sixth color used in confetti animations.
         */
        color6?: Hwb;
    }>;
    debugConsole?: Readonly<{
        /**
         * Foreground color for error messages in debug REPL console.
         */
        errorForeground?: Hwb;
        /**
         * Foreground color for info messages in debug REPL console.
         */
        infoForeground?: Hwb;
        /**
         * Foreground color for source filenames in debug REPL console.
         */
        sourceForeground?: Hwb;
        /**
         * Foreground color for warning messages in debug REPL console.
         */
        warningForeground?: Hwb;
    }>;
    debugConsoleInputIcon?: Readonly<{
        /**
         * Foreground color for debug console input marker icon.
         */
        foreground?: Hwb;
    }>;
    debugExceptionWidget?: Readonly<{
        /**
         * Exception widget background color.
         */
        background?: Hwb;
        /**
         * Exception widget border color.
         */
        border?: Hwb;
    }>;
    debugIcon?: Readonly<{
        /**
         * Icon color for the current breakpoint stack frame.
         */
        breakpointCurrentStackframeForeground?: Hwb;
        /**
         * Icon color for disabled breakpoints.
         */
        breakpointDisabledForeground?: Hwb;
        /**
         * Icon color for breakpoints.
         */
        breakpointForeground?: Hwb;
        /**
         * Icon color for all breakpoint stack frames.
         */
        breakpointStackframeForeground?: Hwb;
        /**
         * Icon color for unverified breakpoints.
         */
        breakpointUnverifiedForeground?: Hwb;
        /**
         * Debug toolbar icon for continue.
         */
        continueForeground?: Hwb;
        /**
         * Debug toolbar icon for disconnect.
         */
        disconnectForeground?: Hwb;
        /**
         * Debug toolbar icon for pause.
         */
        pauseForeground?: Hwb;
        /**
         * Debug toolbar icon for restart.
         */
        restartForeground?: Hwb;
        /**
         * Debug toolbar icon for start debugging.
         */
        startForeground?: Hwb;
        /**
         * Debug toolbar icon for step back.
         */
        stepBackForeground?: Hwb;
        /**
         * Debug toolbar icon for step into.
         */
        stepIntoForeground?: Hwb;
        /**
         * Debug toolbar icon for step over.
         */
        stepOutForeground?: Hwb;
        /**
         * Debug toolbar icon for step over.
         */
        stepOverForeground?: Hwb;
        /**
         * Debug toolbar icon for stop.
         */
        stopForeground?: Hwb;
    }>;
    debugTokenExpression?: Readonly<{
        /**
         * Foreground color for booleans in the debug views (ie. the Variables or
         * Watch view).
         */
        boolean?: Hwb;
        /**
         * Foreground color for expression errors in the debug views (ie. the
         * Variables or Watch view) and for error logs shown in the debug console.
         */
        error?: Hwb;
        /**
         * Foreground color for the token names shown in the debug views (ie. the
         * Variables or Watch view).
         */
        name?: Hwb;
        /**
         * Foreground color for numbers in the debug views (ie. the Variables or
         * Watch view).
         */
        number?: Hwb;
        /**
         * Foreground color for strings in the debug views (ie. the Variables or
         * Watch view).
         */
        string?: Hwb;
        /**
         * Foreground color for the token types shown in the debug views (ie. the
         * Variables or Watch view).
         */
        type?: Hwb;
        /**
         * Foreground color for the token values shown in the debug views (ie. the
         * Variables or Watch view).
         */
        value?: Hwb;
    }>;
    debugToolBar?: Readonly<{
        /**
         * Debug toolbar background color.
         */
        background?: Hwb;
        /**
         * Debug toolbar border color.
         */
        border?: Hwb;
    }>;
    debugView?: Readonly<{
        /**
         * Background color for a label shown in the CALL STACK view when the
         * debugger breaks on an exception.
         */
        exceptionLabelBackground?: Hwb;
        /**
         * Foreground color for a label shown in the CALL STACK view when the
         * debugger breaks on an exception.
         */
        exceptionLabelForeground?: Hwb;
        /**
         * Background color for a label in the CALL STACK view showing the current
         * session's or thread's state.
         */
        stateLabelBackground?: Hwb;
        /**
         * Foreground color for a label in the CALL STACK view showing the current
         * session's or thread's state.
         */
        stateLabelForeground?: Hwb;
        /**
         * Color used to highlight value changes in the debug views (ie. in the
         * Variables view).
         */
        valueChangedHighlight?: Hwb;
    }>;
    diffEditor?: Readonly<{
        /**
         * Border color between the two text editors.
         */
        border?: Hwb;
        /**
         * Color of the diff editor's diagonal fill. The diagonal fill is used in
         * side-by-side diff views.
         */
        diagonalFill?: Hwb;
        /**
         * Background color for lines that got inserted. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        insertedLineBackground?: Hwb;
        /**
         * Background color for text that got inserted. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        insertedTextBackground?: Hwb;
        /**
         * Outline color for the text that got inserted.
         */
        insertedTextBorder?: Hwb;
        /**
         * The border color for text that got moved in the diff editor.
         */
        'move.border'?: Hwb;
        /**
         * The active border color for text that got moved in the diff editor.
         */
        'moveActive.border'?: Hwb;
        /**
         * Background color for lines that got removed. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        removedLineBackground?: Hwb;
        /**
         * Background color for text that got removed. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        removedTextBackground?: Hwb;
        /**
         * Outline color for text that got removed.
         */
        removedTextBorder?: Hwb;
        /**
         * The background color of unchanged code in the diff editor.
         */
        unchangedCodeBackground?: Hwb;
        /**
         * The background color of unchanged blocks in the diff editor.
         */
        unchangedRegionBackground?: Hwb;
        /**
         * The foreground color of unchanged blocks in the diff editor.
         */
        unchangedRegionForeground?: Hwb;
        /**
         * The color of the shadow around unchanged region widgets.
         */
        unchangedRegionShadow?: Hwb;
    }>;
    diffEditorGutter?: Readonly<{
        /**
         * Background color for the margin where lines got inserted.
         */
        insertedLineBackground?: Hwb;
        /**
         * Background color for the margin where lines got removed.
         */
        removedLineBackground?: Hwb;
    }>;
    diffEditorOverview?: Readonly<{
        /**
         * Diff overview ruler foreground for inserted content.
         */
        insertedForeground?: Hwb;
        /**
         * Diff overview ruler foreground for removed content.
         */
        removedForeground?: Hwb;
    }>;
    dropdown?: Readonly<{
        /**
         * Dropdown background.
         */
        background?: Hwb;
        /**
         * Dropdown border.
         */
        border?: Hwb;
        /**
         * Dropdown foreground.
         */
        foreground?: Hwb;
        /**
         * Dropdown list background.
         */
        listBackground?: Hwb;
    }>;
    editor?: Readonly<{
        /**
         * Editor background color.
         */
        background?: Hwb;
        /**
         * Border color of the editor surface in the modern layout.
         */
        border?: Hwb;
        /**
         * The border color for an IME composition.
         */
        compositionBorder?: Hwb;
        /**
         * Color of the current search match.
         */
        findMatchBackground?: Hwb;
        /**
         * Border color of the current search match.
         */
        findMatchBorder?: Hwb;
        /**
         * Text color of the current search match.
         */
        findMatchForeground?: Hwb;
        /**
         * Color of the other search matches. The color must not be opaque so as not
         * to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchHighlightBackground?: Hwb;
        /**
         * Border color of the other search matches.
         */
        findMatchHighlightBorder?: Hwb;
        /**
         * Foreground color of the other search matches.
         */
        findMatchHighlightForeground?: Hwb;
        /**
         * Color of the range limiting the search. The color must not be opaque so
         * as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findRangeHighlightBackground?: Hwb;
        /**
         * Border color of the range limiting the search. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findRangeHighlightBorder?: Hwb;
        /**
         * Background color for the highlight of line at focused stack frame
         * position.
         */
        focusedStackFrameHighlightBackground?: Hwb;
        /**
         * Background color behind folded ranges. The color must not be opaque so as
         * not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        foldBackground?: Hwb;
        /**
         * Color of the collapsed text after the first line of a folded range.
         */
        foldPlaceholderForeground?: Hwb;
        /**
         * Editor default foreground color.
         */
        foreground?: Hwb;
        /**
         * Highlight below the word for which a hover is shown. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        hoverHighlightBackground?: Hwb;
        /**
         * Background color for the highlight of line at the cursor position when
         * the editor is not focused.
         */
        inactiveLineHighlightBackground?: Hwb;
        /**
         * Color of the selection in an inactive editor. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        inactiveSelectionBackground?: Hwb;
        /**
         * Color for the debug inline value background.
         */
        inlineValuesBackground?: Hwb;
        /**
         * Color for the debug inline value text.
         */
        inlineValuesForeground?: Hwb;
        /**
         * Background color for the highlight of line at the cursor position.
         */
        lineHighlightBackground?: Hwb;
        /**
         * Background color for the border around the line at the cursor position.
         */
        lineHighlightBorder?: Hwb;
        /**
         * Background color when the editor auto renames on type.
         */
        linkedEditingBackground?: Hwb;
        /**
         * Foreground color of the placeholder text in the editor.
         */
        'placeholder.foreground'?: Hwb;
        /**
         * Background color of highlighted ranges, like by quick open and find
         * features. The color must not be opaque so as not to hide underlying
         * decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        rangeHighlightBackground?: Hwb;
        /**
         * Background color of the border around highlighted ranges.
         */
        rangeHighlightBorder?: Hwb;
        /**
         * Color of the editor selection.
         */
        selectionBackground?: Hwb;
        /**
         * Color of the selected text for high contrast.
         */
        selectionForeground?: Hwb;
        /**
         * Color for regions with the same content as the selection. The color must
         * not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        selectionHighlightBackground?: Hwb;
        /**
         * Border color for regions with the same content as the selection.
         */
        selectionHighlightBorder?: Hwb;
        /**
         * Highlight background color of the final tabstop of a snippet.
         */
        snippetFinalTabstopHighlightBackground?: Hwb;
        /**
         * Highlight border color of the final tabstop of a snippet.
         */
        snippetFinalTabstopHighlightBorder?: Hwb;
        /**
         * Highlight background color of a snippet tabstop.
         */
        snippetTabstopHighlightBackground?: Hwb;
        /**
         * Highlight border color of a snippet tabstop.
         */
        snippetTabstopHighlightBorder?: Hwb;
        /**
         * Background color for the highlight of line at the top stack frame
         * position.
         */
        stackFrameHighlightBackground?: Hwb;
        /**
         * Background color of highlighted symbol, like for go to definition or go
         * next/previous symbol. The color must not be opaque so as not to hide
         * underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        symbolHighlightBackground?: Hwb;
        /**
         * Background color of the border around highlighted symbols.
         */
        symbolHighlightBorder?: Hwb;
        /**
         * Background color of a symbol during read-access, like reading a variable.
         * The color must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        wordHighlightBackground?: Hwb;
        /**
         * Border color of a symbol during read-access, like reading a variable.
         */
        wordHighlightBorder?: Hwb;
        /**
         * Background color of a symbol during write-access, like writing to a
         * variable. The color must not be opaque so as not to hide underlying
         * decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        wordHighlightStrongBackground?: Hwb;
        /**
         * Border color of a symbol during write-access, like writing to a variable.
         */
        wordHighlightStrongBorder?: Hwb;
        /**
         * Background color of a textual occurrence for a symbol. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        wordHighlightTextBackground?: Hwb;
        /**
         * Border color of a textual occurrence for a symbol.
         */
        wordHighlightTextBorder?: Hwb;
    }>;
    editorActionList?: Readonly<{
        /**
         * Action List background color.
         */
        background?: Hwb;
        /**
         * Action List background color for the focused item.
         */
        focusBackground?: Hwb;
        /**
         * Action List foreground color for the focused item.
         */
        focusForeground?: Hwb;
        /**
         * Action List foreground color.
         */
        foreground?: Hwb;
    }>;
    editorActiveLineNumber?: Readonly<{
        /**
         * Color of editor active line number.
         *
         * @deprecated Id is deprecated. Use 'editorLineNumber.activeForeground'
         * instead.
         */
        foreground?: Hwb;
    }>;
    editorBracketHighlight?: Readonly<{
        /**
         * Foreground color of brackets (1). Requires enabling bracket pair
         * colorization.
         */
        foreground1?: Hwb;
        /**
         * Foreground color of brackets (2). Requires enabling bracket pair
         * colorization.
         */
        foreground2?: Hwb;
        /**
         * Foreground color of brackets (3). Requires enabling bracket pair
         * colorization.
         */
        foreground3?: Hwb;
        /**
         * Foreground color of brackets (4). Requires enabling bracket pair
         * colorization.
         */
        foreground4?: Hwb;
        /**
         * Foreground color of brackets (5). Requires enabling bracket pair
         * colorization.
         */
        foreground5?: Hwb;
        /**
         * Foreground color of brackets (6). Requires enabling bracket pair
         * colorization.
         */
        foreground6?: Hwb;
        /**
         * Foreground color of unexpected brackets.
         */
        'unexpectedBracket.foreground'?: Hwb;
    }>;
    editorBracketMatch?: Readonly<{
        /**
         * Background color behind matching brackets.
         */
        background?: Hwb;
        /**
         * Color for matching brackets boxes.
         */
        border?: Hwb;
        /**
         * Foreground color for matching brackets.
         */
        foreground?: Hwb;
    }>;
    editorBracketPairGuide?: Readonly<{
        /**
         * Background color of active bracket pair guides (1). Requires enabling
         * bracket pair guides.
         */
        activeBackground1?: Hwb;
        /**
         * Background color of active bracket pair guides (2). Requires enabling
         * bracket pair guides.
         */
        activeBackground2?: Hwb;
        /**
         * Background color of active bracket pair guides (3). Requires enabling
         * bracket pair guides.
         */
        activeBackground3?: Hwb;
        /**
         * Background color of active bracket pair guides (4). Requires enabling
         * bracket pair guides.
         */
        activeBackground4?: Hwb;
        /**
         * Background color of active bracket pair guides (5). Requires enabling
         * bracket pair guides.
         */
        activeBackground5?: Hwb;
        /**
         * Background color of active bracket pair guides (6). Requires enabling
         * bracket pair guides.
         */
        activeBackground6?: Hwb;
        /**
         * Background color of inactive bracket pair guides (1). Requires enabling
         * bracket pair guides.
         */
        background1?: Hwb;
        /**
         * Background color of inactive bracket pair guides (2). Requires enabling
         * bracket pair guides.
         */
        background2?: Hwb;
        /**
         * Background color of inactive bracket pair guides (3). Requires enabling
         * bracket pair guides.
         */
        background3?: Hwb;
        /**
         * Background color of inactive bracket pair guides (4). Requires enabling
         * bracket pair guides.
         */
        background4?: Hwb;
        /**
         * Background color of inactive bracket pair guides (5). Requires enabling
         * bracket pair guides.
         */
        background5?: Hwb;
        /**
         * Background color of inactive bracket pair guides (6). Requires enabling
         * bracket pair guides.
         */
        background6?: Hwb;
    }>;
    editorCodeLens?: Readonly<{
        /**
         * Foreground color of editor CodeLens.
         */
        foreground?: Hwb;
    }>;
    editorCommentsWidget?: Readonly<{
        /**
         * Color of background for currently selected or hovered comment range.
         */
        rangeActiveBackground?: Hwb;
        /**
         * Color of background for comment ranges.
         */
        rangeBackground?: Hwb;
        /**
         * Color of the outline around the code that a floating comment thread is
         * about, and of the line connecting the thread to that code, when the
         * thread is neither resolved nor unresolved.
         */
        rangeBorder?: Hwb;
        /**
         * Background color for comment reply input box.
         */
        replyInputBackground?: Hwb;
        /**
         * Color of borders and arrow for resolved comments.
         */
        resolvedBorder?: Hwb;
        /**
         * Color of borders and arrow for unresolved comments.
         */
        unresolvedBorder?: Hwb;
    }>;
    editorCursor?: Readonly<{
        /**
         * The background color of the editor cursor. Allows customizing the color
         * of a character overlapped by a block cursor.
         */
        background?: Hwb;
        /**
         * Color of the editor cursor.
         */
        foreground?: Hwb;
    }>;
    editorError?: Readonly<{
        /**
         * Background color of error text in the editor. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        background?: Hwb;
        /**
         * If set, color of double underlines for errors in the editor.
         */
        border?: Hwb;
        /**
         * Foreground color of error squigglies in the editor.
         */
        foreground?: Hwb;
    }>;
    editorGhostText?: Readonly<{
        /**
         * Background color of the ghost text in the editor.
         */
        background?: Hwb;
        /**
         * Border color of ghost text in the editor.
         */
        border?: Hwb;
        /**
         * Foreground color of the ghost text in the editor.
         */
        foreground?: Hwb;
    }>;
    editorGroup?: Readonly<{
        /**
         * Color to separate multiple editor groups from each other. Editor groups
         * are the containers of editors.
         */
        border?: Hwb;
        /**
         * Background color when dragging editors around. The color should have
         * transparency so that the editor contents can still shine through.
         */
        dropBackground?: Hwb;
        /**
         * Background color of text shown over editors when dragging files. This
         * text informs the user that they can hold shift to drop into the editor.
         */
        dropIntoPromptBackground?: Hwb;
        /**
         * Border color of text shown over editors when dragging files. This text
         * informs the user that they can hold shift to drop into the editor.
         */
        dropIntoPromptBorder?: Hwb;
        /**
         * Foreground color of text shown over editors when dragging files. This
         * text informs the user that they can hold shift to drop into the editor.
         */
        dropIntoPromptForeground?: Hwb;
        /**
         * Background color of an empty editor group. Editor groups are the
         * containers of editors.
         */
        emptyBackground?: Hwb;
        /**
         * Border color of an empty editor group that is focused. Editor groups are
         * the containers of editors.
         */
        focusedEmptyBorder?: Hwb;
    }>;
    editorGroupHeader?: Readonly<{
        /**
         * Border color of the editor group title header. Editor groups are the
         * containers of editors.
         */
        border?: Hwb;
        /**
         * Background color of connected tab strips in editor group and pane headers
         * when the modern UI is enabled.
         */
        connectedTabsBackground?: Hwb;
        /**
         * Background color of the editor group title header when
         * (`"workbench.editor.showTabs": "single"`). Editor groups are the
         * containers of editors.
         */
        noTabsBackground?: Hwb;
        /**
         * Background color of the editor group title header when tabs are enabled.
         * Editor groups are the containers of editors.
         */
        tabsBackground?: Hwb;
        /**
         * Border color of the editor group title header when tabs are enabled.
         * Editor groups are the containers of editors.
         */
        tabsBorder?: Hwb;
    }>;
    editorGutter?: Readonly<{
        /**
         * Editor gutter background color for lines that are added.
         */
        addedBackground?: Hwb;
        /**
         * Editor gutter secondary background color for lines that are added.
         */
        addedSecondaryBackground?: Hwb;
        /**
         * Background color of the editor gutter. The gutter contains the glyph
         * margins and the line numbers.
         */
        background?: Hwb;
        /**
         * Editor gutter decoration color for commenting glyphs for comment threads
         * with draft comments.
         */
        commentDraftGlyphForeground?: Hwb;
        /**
         * Editor gutter decoration color for commenting glyphs.
         */
        commentGlyphForeground?: Hwb;
        /**
         * Editor gutter decoration color for commenting ranges. This color should
         * be opaque.
         */
        commentRangeForeground?: Hwb;
        /**
         * Editor gutter decoration color for commenting glyphs for unresolved
         * comment threads.
         */
        commentUnresolvedGlyphForeground?: Hwb;
        /**
         * Editor gutter background color for lines that are deleted.
         */
        deletedBackground?: Hwb;
        /**
         * Editor gutter secondary background color for lines that are deleted.
         */
        deletedSecondaryBackground?: Hwb;
        /**
         * Color of the folding control in the editor gutter.
         */
        foldingControlForeground?: Hwb;
        /**
         * Editor gutter decoration color for gutter item background. This color
         * should be opaque.
         */
        itemBackground?: Hwb;
        /**
         * Editor gutter decoration color for gutter item glyphs.
         */
        itemGlyphForeground?: Hwb;
        /**
         * Editor gutter background color for lines that are modified.
         */
        modifiedBackground?: Hwb;
        /**
         * Editor gutter secondary background color for lines that are modified.
         */
        modifiedSecondaryBackground?: Hwb;
    }>;
    editorHint?: Readonly<{
        /**
         * If set, color of double underlines for hints in the editor.
         */
        border?: Hwb;
        /**
         * Foreground color of hint squigglies in the editor.
         */
        foreground?: Hwb;
    }>;
    editorHoverWidget?: Readonly<{
        /**
         * Background color of the editor hover.
         */
        background?: Hwb;
        /**
         * Border color of the editor hover.
         */
        border?: Hwb;
        /**
         * Foreground color of the editor hover.
         */
        foreground?: Hwb;
        /**
         * Foreground color of the active item in the parameter hint.
         */
        highlightForeground?: Hwb;
        /**
         * Foreground color of links in hovers. When not set, the text link colors
         * are used.
         */
        linkForeground?: Hwb;
        /**
         * Background color of the editor hover status bar.
         */
        statusBarBackground?: Hwb;
    }>;
    editorIndentGuide?: Readonly<{
        /**
         * Color of the active editor indentation guides.
         *
         * @deprecated 'editorIndentGuide.activeBackground' is deprecated. Use
         * 'editorIndentGuide.activeBackground1' instead.
         */
        activeBackground?: Hwb;
        /**
         * Color of the active editor indentation guides (1).
         */
        activeBackground1?: Hwb;
        /**
         * Color of the active editor indentation guides (2).
         */
        activeBackground2?: Hwb;
        /**
         * Color of the active editor indentation guides (3).
         */
        activeBackground3?: Hwb;
        /**
         * Color of the active editor indentation guides (4).
         */
        activeBackground4?: Hwb;
        /**
         * Color of the active editor indentation guides (5).
         */
        activeBackground5?: Hwb;
        /**
         * Color of the active editor indentation guides (6).
         */
        activeBackground6?: Hwb;
        /**
         * Color of the editor indentation guides.
         *
         * @deprecated 'editorIndentGuide.background' is deprecated. Use
         * 'editorIndentGuide.background1' instead.
         */
        background?: Hwb;
        /**
         * Color of the editor indentation guides (1).
         */
        background1?: Hwb;
        /**
         * Color of the editor indentation guides (2).
         */
        background2?: Hwb;
        /**
         * Color of the editor indentation guides (3).
         */
        background3?: Hwb;
        /**
         * Color of the editor indentation guides (4).
         */
        background4?: Hwb;
        /**
         * Color of the editor indentation guides (5).
         */
        background5?: Hwb;
        /**
         * Color of the editor indentation guides (6).
         */
        background6?: Hwb;
    }>;
    editorInfo?: Readonly<{
        /**
         * Background color of info text in the editor. The color must not be opaque
         * so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        background?: Hwb;
        /**
         * If set, color of double underlines for infos in the editor.
         */
        border?: Hwb;
        /**
         * Foreground color of info squigglies in the editor.
         */
        foreground?: Hwb;
    }>;
    editorInlayHint?: Readonly<{
        /**
         * Background color of inline hints.
         */
        background?: Hwb;
        /**
         * Foreground color of inline hints.
         */
        foreground?: Hwb;
        /**
         * Background color of inline hints for parameters.
         */
        parameterBackground?: Hwb;
        /**
         * Foreground color of inline hints for parameters.
         */
        parameterForeground?: Hwb;
        /**
         * Background color of inline hints for types.
         */
        typeBackground?: Hwb;
        /**
         * Foreground color of inline hints for types.
         */
        typeForeground?: Hwb;
    }>;
    editorLightBulb?: Readonly<{
        /**
         * The color used for the lightbulb actions icon.
         */
        foreground?: Hwb;
    }>;
    editorLightBulbAi?: Readonly<{
        /**
         * The color used for the lightbulb AI icon.
         */
        foreground?: Hwb;
    }>;
    editorLightBulbAutoFix?: Readonly<{
        /**
         * The color used for the lightbulb auto fix actions icon.
         */
        foreground?: Hwb;
    }>;
    editorLineNumber?: Readonly<{
        /**
         * Color of editor active line number.
         */
        activeForeground?: Hwb;
        /**
         * Color of the final editor line when editor.renderFinalNewline is set to
         * dimmed.
         */
        dimmedForeground?: Hwb;
        /**
         * Color of editor line numbers.
         */
        foreground?: Hwb;
    }>;
    editorLink?: Readonly<{
        /**
         * Color of active links.
         */
        activeForeground?: Hwb;
    }>;
    editorMarkerNavigation?: Readonly<{
        /**
         * Editor marker navigation widget background.
         */
        background?: Hwb;
    }>;
    editorMarkerNavigationError?: Readonly<{
        /**
         * Editor marker navigation widget error color.
         */
        background?: Hwb;
        /**
         * Editor marker navigation widget error heading background.
         */
        headerBackground?: Hwb;
    }>;
    editorMarkerNavigationInfo?: Readonly<{
        /**
         * Editor marker navigation widget info color.
         */
        background?: Hwb;
        /**
         * Editor marker navigation widget info heading background.
         */
        headerBackground?: Hwb;
    }>;
    editorMarkerNavigationWarning?: Readonly<{
        /**
         * Editor marker navigation widget warning color.
         */
        background?: Hwb;
        /**
         * Editor marker navigation widget warning heading background.
         */
        headerBackground?: Hwb;
    }>;
    editorMinimap?: Readonly<{
        /**
         * Minimap marker color for inline chat inserted content.
         */
        inlineChatInserted?: Hwb;
    }>;
    editorMultiCursor?: Readonly<{
        /**
         * The background color of the primary editor cursor when multiple cursors
         * are present. Allows customizing the color of a character overlapped by a
         * block cursor.
         */
        'primary.background'?: Hwb;
        /**
         * Color of the primary editor cursor when multiple cursors are present.
         */
        'primary.foreground'?: Hwb;
        /**
         * The background color of secondary editor cursors when multiple cursors
         * are present. Allows customizing the color of a character overlapped by a
         * block cursor.
         */
        'secondary.background'?: Hwb;
        /**
         * Color of secondary editor cursors when multiple cursors are present.
         */
        'secondary.foreground'?: Hwb;
    }>;
    editorOverviewRuler?: Readonly<{
        /**
         * Overview ruler marker color for added content.
         */
        addedForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for agent feedback. This color
         * should be opaque.
         */
        agentFeedbackForeground?: Hwb;
        /**
         * Background color of the editor overview ruler.
         */
        background?: Hwb;
        /**
         * Color of the overview ruler border.
         */
        border?: Hwb;
        /**
         * Overview ruler marker color for matching brackets.
         */
        bracketMatchForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for comment threads with draft
         * comments. This color should be opaque.
         */
        commentDraftForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for resolved comments. This color
         * should be opaque.
         */
        commentForeground?: Hwb;
        /**
         * Editor overview ruler decoration color for unresolved comments. This
         * color should be opaque.
         */
        commentUnresolvedForeground?: Hwb;
        /**
         * Common ancestor overview ruler foreground for inline merge-conflicts.
         */
        commonContentForeground?: Hwb;
        /**
         * Current overview ruler foreground for inline merge-conflicts.
         */
        currentContentForeground?: Hwb;
        /**
         * Overview ruler marker color for deleted content.
         */
        deletedForeground?: Hwb;
        /**
         * Overview ruler marker color for errors.
         */
        errorForeground?: Hwb;
        /**
         * Overview ruler marker color for find matches. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchForeground?: Hwb;
        /**
         * Incoming overview ruler foreground for inline merge-conflicts.
         */
        incomingContentForeground?: Hwb;
        /**
         * Overview ruler marker color for infos.
         */
        infoForeground?: Hwb;
        /**
         * Overview ruler marker color for inline chat inserted content.
         */
        inlineChatInserted?: Hwb;
        /**
         * Overview ruler marker color for inline chat removed content.
         */
        inlineChatRemoved?: Hwb;
        /**
         * Overview ruler marker color for modified content.
         */
        modifiedForeground?: Hwb;
        /**
         * Overview ruler marker color for range highlights. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        rangeHighlightForeground?: Hwb;
        /**
         * Overview ruler marker color for selection highlights. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        selectionHighlightForeground?: Hwb;
        /**
         * Overview ruler marker color for warnings.
         */
        warningForeground?: Hwb;
        /**
         * Overview ruler marker color for symbol highlights. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        wordHighlightForeground?: Hwb;
        /**
         * Overview ruler marker color for write-access symbol highlights. The color
         * must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        wordHighlightStrongForeground?: Hwb;
        /**
         * Overview ruler marker color of a textual occurrence for a symbol. The
         * color must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        wordHighlightTextForeground?: Hwb;
    }>;
    editorPane?: Readonly<{
        /**
         * Background color of the editor pane visible on the left and right side of
         * the centered editor layout.
         */
        background?: Hwb;
    }>;
    editorRuler?: Readonly<{
        /**
         * Color of the editor rulers.
         */
        foreground?: Hwb;
    }>;
    editorStickyScroll?: Readonly<{
        /**
         * Background color of sticky scroll in the editor.
         */
        background?: Hwb;
        /**
         * Border color of sticky scroll in the editor.
         */
        border?: Hwb;
        /**
         * Shadow color of sticky scroll in the editor.
         */
        shadow?: Hwb;
    }>;
    editorStickyScrollGutter?: Readonly<{
        /**
         * Background color of the gutter part of sticky scroll in the editor.
         */
        background?: Hwb;
    }>;
    editorStickyScrollHover?: Readonly<{
        /**
         * Background color of sticky scroll on hover in the editor.
         */
        background?: Hwb;
    }>;
    editorSuggestWidget?: Readonly<{
        /**
         * Background color of the suggest widget.
         */
        background?: Hwb;
        /**
         * Border color of the suggest widget.
         */
        border?: Hwb;
        /**
         * Color of the match highlights in the suggest widget when an item is
         * focused.
         */
        focusHighlightForeground?: Hwb;
        /**
         * Outline color of the focused (keyboard-navigated) entry in the suggest
         * widget.
         */
        focusOutline?: Hwb;
        /**
         * Foreground color of the suggest widget.
         */
        foreground?: Hwb;
        /**
         * Color of the match highlights in the suggest widget.
         */
        highlightForeground?: Hwb;
        /**
         * Background color of the selected entry in the suggest widget.
         */
        selectedBackground?: Hwb;
        /**
         * Foreground color of the selected entry in the suggest widget.
         */
        selectedForeground?: Hwb;
        /**
         * Icon foreground color of the selected entry in the suggest widget.
         */
        selectedIconForeground?: Hwb;
    }>;
    editorSuggestWidgetStatus?: Readonly<{
        /**
         * Foreground color of the suggest widget status.
         */
        foreground?: Hwb;
    }>;
    editorUnicodeHighlight?: Readonly<{
        /**
         * Background color used to highlight Unicode characters.
         */
        background?: Hwb;
        /**
         * Border color used to highlight Unicode characters.
         */
        border?: Hwb;
    }>;
    editorUnnecessaryCode?: Readonly<{
        /**
         * Border color of unnecessary (unused) source code in the editor.
         */
        border?: Hwb;
        /**
         * Opacity of unnecessary (unused) source code in the editor. For example,
         * "#000000c0" will render the code with 75% opacity. For high contrast
         * themes, use the 'editorUnnecessaryCode.border' theme color to underline
         * unnecessary code instead of fading it out.
         */
        opacity?: Hwb;
    }>;
    editorWarning?: Readonly<{
        /**
         * Background color of warning text in the editor. The color must not be
         * opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        background?: Hwb;
        /**
         * If set, color of double underlines for warnings in the editor.
         */
        border?: Hwb;
        /**
         * Foreground color of warning squigglies in the editor.
         */
        foreground?: Hwb;
    }>;
    editorWhitespace?: Readonly<{
        /**
         * Color of whitespace characters in the editor.
         */
        foreground?: Hwb;
    }>;
    editorWidget?: Readonly<{
        /**
         * Background color of editor widgets, such as find/replace.
         */
        background?: Hwb;
        /**
         * Border color of editor widgets. The color is only used if the widget
         * chooses to have a border and if the color is not overridden by a widget.
         */
        border?: Hwb;
        /**
         * Foreground color of editor widgets, such as find/replace.
         */
        foreground?: Hwb;
        /**
         * Border color of the resize bar of editor widgets. The color is only used
         * if the widget chooses to have a resize border and if the color is not
         * overridden by a widget.
         */
        resizeBorder?: Hwb;
    }>;
    editorWordWrapIndicator?: Readonly<{
        /**
         * Color of the indicator shown at the end of a soft wrapped line in the
         * editor.
         */
        foreground?: Hwb;
    }>;
    extensionBadge?: Readonly<{
        /**
         * Background color for the remote badge in the extensions view.
         */
        remoteBackground?: Hwb;
        /**
         * Foreground color for the remote badge in the extensions view.
         */
        remoteForeground?: Hwb;
    }>;
    extensionButton?: Readonly<{
        /**
         * Button background color for extension actions.
         */
        background?: Hwb;
        /**
         * Button border color for extension actions.
         */
        border?: Hwb;
        /**
         * Button foreground color for extension actions.
         */
        foreground?: Hwb;
        /**
         * Button background hover color for extension actions.
         */
        hoverBackground?: Hwb;
        /**
         * Button background color for extension actions that stand out (e.g.
         * install button).
         */
        prominentBackground?: Hwb;
        /**
         * Button foreground color for extension actions that stand out (e.g.
         * install button).
         */
        prominentForeground?: Hwb;
        /**
         * Button background hover color for extension actions that stand out (e.g.
         * install button).
         */
        prominentHoverBackground?: Hwb;
        /**
         * Button separator color for extension actions.
         */
        separator?: Hwb;
    }>;
    extensionIcon?: Readonly<{
        /**
         * The icon color for pre-release extension.
         */
        preReleaseForeground?: Hwb;
        /**
         * The icon color for private extensions.
         */
        privateForeground?: Hwb;
        /**
         * The icon color for extension sponsor.
         */
        sponsorForeground?: Hwb;
        /**
         * The icon color for extension ratings.
         */
        starForeground?: Hwb;
        /**
         * The icon color for extension verified publisher.
         */
        verifiedForeground?: Hwb;
    }>;
    git?: Readonly<{
        /**
         * Color for the blame editor decoration.
         */
        'blame.editorDecorationForeground'?: Hwb;
    }>;
    gitDecoration?: Readonly<{
        /**
         * Color for added resources.
         */
        addedResourceForeground?: Hwb;
        /**
         * Color for resources with conflicts.
         */
        conflictingResourceForeground?: Hwb;
        /**
         * Color for deleted resources.
         */
        deletedResourceForeground?: Hwb;
        /**
         * Color for ignored resources.
         */
        ignoredResourceForeground?: Hwb;
        /**
         * Color for modified resources.
         */
        modifiedResourceForeground?: Hwb;
        /**
         * Color for renamed or copied resources.
         */
        renamedResourceForeground?: Hwb;
        /**
         * Color for deleted resources which have been staged.
         */
        stageDeletedResourceForeground?: Hwb;
        /**
         * Color for modified resources which have been staged.
         */
        stageModifiedResourceForeground?: Hwb;
        /**
         * Color for submodule resources.
         */
        submoduleResourceForeground?: Hwb;
        /**
         * Color for untracked resources.
         */
        untrackedResourceForeground?: Hwb;
    }>;
    icon?: Readonly<{
        /**
         * The default color for icons in the workbench.
         */
        foreground?: Hwb;
    }>;
    inactiveSessionView?: Readonly<{
        /**
         * Background color of an inactive session view in the agent sessions
         * window.
         */
        background?: Hwb;
        /**
         * Foreground color of an inactive session view in the agent sessions
         * window.
         */
        foreground?: Hwb;
    }>;
    inlineChat?: Readonly<{
        /**
         * Background color of the interactive editor widget.
         */
        background?: Hwb;
        /**
         * Border color of the interactive editor widget.
         */
        border?: Hwb;
        /**
         * Foreground color of the interactive editor widget.
         */
        foreground?: Hwb;
        /**
         * Shadow color of the interactive editor widget.
         */
        shadow?: Hwb;
    }>;
    inlineChatDiff?: Readonly<{
        /**
         * Background color of inserted text in the interactive editor input.
         */
        inserted?: Hwb;
        /**
         * Background color of removed text in the interactive editor input.
         */
        removed?: Hwb;
    }>;
    inlineChatInput?: Readonly<{
        /**
         * Background color of the interactive editor input.
         */
        background?: Hwb;
        /**
         * Border color of the interactive editor input.
         */
        border?: Hwb;
        /**
         * Border color of the interactive editor input when focused.
         */
        focusBorder?: Hwb;
        /**
         * Foreground color of the interactive editor input placeholder.
         */
        placeholderForeground?: Hwb;
    }>;
    inlineEdit?: Readonly<{
        /**
         * Background color for the inline edit gutter indicator.
         */
        'gutterIndicator.background'?: Hwb;
        /**
         * Background color for the primary inline edit gutter indicator.
         */
        'gutterIndicator.primaryBackground'?: Hwb;
        /**
         * Border color for the primary inline edit gutter indicator.
         */
        'gutterIndicator.primaryBorder'?: Hwb;
        /**
         * Foreground color for the primary inline edit gutter indicator.
         */
        'gutterIndicator.primaryForeground'?: Hwb;
        /**
         * Background color for the secondary inline edit gutter indicator.
         */
        'gutterIndicator.secondaryBackground'?: Hwb;
        /**
         * Border color for the secondary inline edit gutter indicator.
         */
        'gutterIndicator.secondaryBorder'?: Hwb;
        /**
         * Foreground color for the secondary inline edit gutter indicator.
         */
        'gutterIndicator.secondaryForeground'?: Hwb;
        /**
         * Background color for the successful inline edit gutter indicator.
         */
        'gutterIndicator.successfulBackground'?: Hwb;
        /**
         * Border color for the successful inline edit gutter indicator.
         */
        'gutterIndicator.successfulBorder'?: Hwb;
        /**
         * Foreground color for the successful inline edit gutter indicator.
         */
        'gutterIndicator.successfulForeground'?: Hwb;
        /**
         * Background color for the modified text in inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        modifiedBackground?: Hwb;
        /**
         * Border color for the modified text in inline edits.
         */
        modifiedBorder?: Hwb;
        /**
         * Background color for the changed lines in the modified text of inline
         * edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        modifiedChangedLineBackground?: Hwb;
        /**
         * Overlay color for the changed text in the modified text of inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        modifiedChangedTextBackground?: Hwb;
        /**
         * Background color for the original text in inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        originalBackground?: Hwb;
        /**
         * Border color for the original text in inline edits.
         */
        originalBorder?: Hwb;
        /**
         * Background color for the changed lines in the original text of inline
         * edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        originalChangedLineBackground?: Hwb;
        /**
         * Overlay color for the changed text in the original text of inline edits.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        originalChangedTextBackground?: Hwb;
        /**
         * Modified border color for the inline edits widget when tab will accept
         * it.
         */
        tabWillAcceptModifiedBorder?: Hwb;
        /**
         * Original border color for the inline edits widget over the original text
         * when tab will accept it.
         */
        tabWillAcceptOriginalBorder?: Hwb;
    }>;
    input?: Readonly<{
        /**
         * Input box background.
         */
        background?: Hwb;
        /**
         * Input box border.
         */
        border?: Hwb;
        /**
         * Input box foreground.
         */
        foreground?: Hwb;
        /**
         * Input box foreground color for placeholder text.
         */
        placeholderForeground?: Hwb;
    }>;
    inputOption?: Readonly<{
        /**
         * Background hover color of options in input fields.
         */
        activeBackground?: Hwb;
        /**
         * Border color of activated options in input fields.
         */
        activeBorder?: Hwb;
        /**
         * Foreground color of activated options in input fields.
         */
        activeForeground?: Hwb;
        /**
         * Background color of activated options in input fields.
         */
        hoverBackground?: Hwb;
    }>;
    inputValidation?: Readonly<{
        /**
         * Input validation background color for error severity.
         */
        errorBackground?: Hwb;
        /**
         * Input validation border color for error severity.
         */
        errorBorder?: Hwb;
        /**
         * Input validation foreground color for error severity.
         */
        errorForeground?: Hwb;
        /**
         * Input validation background color for information severity.
         */
        infoBackground?: Hwb;
        /**
         * Input validation border color for information severity.
         */
        infoBorder?: Hwb;
        /**
         * Input validation foreground color for information severity.
         */
        infoForeground?: Hwb;
        /**
         * Input validation background color for warning severity.
         */
        warningBackground?: Hwb;
        /**
         * Input validation border color for warning severity.
         */
        warningBorder?: Hwb;
        /**
         * Input validation foreground color for warning severity.
         */
        warningForeground?: Hwb;
    }>;
    interactive?: Readonly<{
        /**
         * The border color for the current interactive code cell when the editor
         * has focus.
         */
        activeCodeBorder?: Hwb;
        /**
         * The border color for the current interactive code cell when the editor
         * does not have focus.
         */
        inactiveCodeBorder?: Hwb;
    }>;
    keybindingLabel?: Readonly<{
        /**
         * Keybinding label background color. The keybinding label is used to
         * represent a keyboard shortcut.
         */
        background?: Hwb;
        /**
         * Keybinding label border color. The keybinding label is used to represent
         * a keyboard shortcut.
         */
        border?: Hwb;
        /**
         * Keybinding label border bottom color. The keybinding label is used to
         * represent a keyboard shortcut.
         */
        bottomBorder?: Hwb;
        /**
         * Keybinding label foreground color. The keybinding label is used to
         * represent a keyboard shortcut.
         */
        foreground?: Hwb;
    }>;
    keybindingTable?: Readonly<{
        /**
         * Background color for the keyboard shortcuts table header.
         */
        headerBackground?: Hwb;
        /**
         * Background color for the keyboard shortcuts table alternating rows.
         */
        rowsBackground?: Hwb;
    }>;
    list?: Readonly<{
        /**
         * List/Tree background color for the selected item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        activeSelectionBackground?: Hwb;
        /**
         * List/Tree foreground color for the selected item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        activeSelectionForeground?: Hwb;
        /**
         * List/Tree icon foreground color for the selected item when the list/tree
         * is active. An active list/tree has keyboard focus, an inactive does not.
         */
        activeSelectionIconForeground?: Hwb;
        /**
         * List/Tree foreground color for items that are deemphasized.
         */
        deemphasizedForeground?: Hwb;
        /**
         * List/Tree drag and drop background when moving items over other items
         * when using the mouse.
         */
        dropBackground?: Hwb;
        /**
         * List/Tree drag and drop border color when moving items between items when
         * using the mouse.
         */
        dropBetweenBackground?: Hwb;
        /**
         * Foreground color of list items containing errors.
         */
        errorForeground?: Hwb;
        /**
         * Background color of the filtered match.
         */
        filterMatchBackground?: Hwb;
        /**
         * Border color of the filtered match.
         */
        filterMatchBorder?: Hwb;
        /**
         * List/Tree outline color for the focused item when the list/tree is active
         * and selected. An active list/tree has keyboard focus, an inactive does
         * not.
         */
        focusAndSelectionOutline?: Hwb;
        /**
         * List/Tree background color for the focused item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        focusBackground?: Hwb;
        /**
         * List/Tree foreground color for the focused item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        focusForeground?: Hwb;
        /**
         * List/Tree foreground color of the match highlights on actively focused
         * items when searching inside the list/tree.
         */
        focusHighlightForeground?: Hwb;
        /**
         * List/Tree outline color for the focused item when the list/tree is
         * active. An active list/tree has keyboard focus, an inactive does not.
         */
        focusOutline?: Hwb;
        /**
         * List/Tree foreground color of the match highlights when searching inside
         * the list/tree.
         */
        highlightForeground?: Hwb;
        /**
         * List/Tree background when hovering over items using the mouse.
         */
        hoverBackground?: Hwb;
        /**
         * List/Tree foreground when hovering over items using the mouse.
         */
        hoverForeground?: Hwb;
        /**
         * List/Tree background color for the focused item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        inactiveFocusBackground?: Hwb;
        /**
         * List/Tree outline color for the focused item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        inactiveFocusOutline?: Hwb;
        /**
         * List/Tree background color for the selected item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        inactiveSelectionBackground?: Hwb;
        /**
         * List/Tree foreground color for the selected item when the list/tree is
         * inactive. An active list/tree has keyboard focus, an inactive does not.
         */
        inactiveSelectionForeground?: Hwb;
        /**
         * List/Tree icon foreground color for the selected item when the list/tree
         * is inactive. An active list/tree has keyboard focus, an inactive does
         * not.
         */
        inactiveSelectionIconForeground?: Hwb;
        /**
         * List/Tree foreground color for invalid items, for example an unresolved
         * root in explorer.
         */
        invalidItemForeground?: Hwb;
        /**
         * Foreground color of list items containing warnings.
         */
        warningForeground?: Hwb;
    }>;
    listFilterWidget?: Readonly<{
        /**
         * Background color of the type filter widget in lists and trees.
         */
        background?: Hwb;
        /**
         * Outline color of the type filter widget in lists and trees, when there
         * are no matches.
         */
        noMatchesOutline?: Hwb;
        /**
         * Outline color of the type filter widget in lists and trees.
         */
        outline?: Hwb;
        /**
         * Shadow color of the type filter widget in lists and trees.
         */
        shadow?: Hwb;
    }>;
    markdownAlert?: Readonly<{
        /**
         * Foreground color for caution alerts in markdown.
         */
        'caution.foreground'?: Hwb;
        /**
         * Foreground color for important alerts in markdown.
         */
        'important.foreground'?: Hwb;
        /**
         * Foreground color for note alerts in markdown.
         */
        'note.foreground'?: Hwb;
        /**
         * Foreground color for tip alerts in markdown.
         */
        'tip.foreground'?: Hwb;
        /**
         * Foreground color for warning alerts in markdown.
         */
        'warning.foreground'?: Hwb;
    }>;
    mcpIcon?: Readonly<{
        /**
         * The icon color for mcp starred.
         */
        starForeground?: Hwb;
    }>;
    menu?: Readonly<{
        /**
         * Background color of menu items.
         */
        background?: Hwb;
        /**
         * Border color of menus.
         */
        border?: Hwb;
        /**
         * Foreground color of menu items.
         */
        foreground?: Hwb;
        /**
         * Background color of the selected menu item in menus.
         */
        selectionBackground?: Hwb;
        /**
         * Border color of the selected menu item in menus.
         */
        selectionBorder?: Hwb;
        /**
         * Foreground color of the selected menu item in menus.
         */
        selectionForeground?: Hwb;
        /**
         * Color of a separator menu item in menus.
         */
        separatorBackground?: Hwb;
    }>;
    menubar?: Readonly<{
        /**
         * Background color of the selected menu item in the menubar.
         */
        selectionBackground?: Hwb;
        /**
         * Border color of the selected menu item in the menubar.
         */
        selectionBorder?: Hwb;
        /**
         * Foreground color of the selected menu item in the menubar.
         */
        selectionForeground?: Hwb;
    }>;
    merge?: Readonly<{
        /**
         * Border color on headers and the splitter in inline merge-conflicts.
         */
        border?: Hwb;
        /**
         * Common ancestor content background in inline merge-conflicts. The color
         * must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        commonContentBackground?: Hwb;
        /**
         * Common ancestor header background in inline merge-conflicts. The color
         * must not be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        commonHeaderBackground?: Hwb;
        /**
         * Current content background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        currentContentBackground?: Hwb;
        /**
         * Current header background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        currentHeaderBackground?: Hwb;
        /**
         * Incoming content background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        incomingContentBackground?: Hwb;
        /**
         * Incoming header background in inline merge-conflicts. The color must not
         * be opaque so as not to hide underlying decorations.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        incomingHeaderBackground?: Hwb;
    }>;
    mergeEditor?: Readonly<{
        /**
         * The background color for changes.
         */
        'change.background'?: Hwb;
        /**
         * The background color for word changes.
         */
        'change.word.background'?: Hwb;
        /**
         * The background color for changes in base.
         */
        'changeBase.background'?: Hwb;
        /**
         * The background color for word changes in base.
         */
        'changeBase.word.background'?: Hwb;
        /**
         * The foreground color for changes in input 1.
         */
        'conflict.handled.minimapOverViewRuler'?: Hwb;
        /**
         * The border color of handled focused conflicts.
         */
        'conflict.handledFocused.border'?: Hwb;
        /**
         * The border color of handled unfocused conflicts.
         */
        'conflict.handledUnfocused.border'?: Hwb;
        /**
         * The background color of decorations in input 1.
         */
        'conflict.input1.background'?: Hwb;
        /**
         * The background color of decorations in input 2.
         */
        'conflict.input2.background'?: Hwb;
        /**
         * The foreground color for changes in input 1.
         */
        'conflict.unhandled.minimapOverViewRuler'?: Hwb;
        /**
         * The border color of unhandled focused conflicts.
         */
        'conflict.unhandledFocused.border'?: Hwb;
        /**
         * The border color of unhandled unfocused conflicts.
         */
        'conflict.unhandledUnfocused.border'?: Hwb;
        /**
         * The background of the "Conflicting Lines" text.
         */
        'conflictingLines.background'?: Hwb;
    }>;
    minimap?: Readonly<{
        /**
         * Minimap background color.
         */
        background?: Hwb;
        /**
         * Color of pending edit regions in the minimap.
         */
        chatEditHighlight?: Hwb;
        /**
         * Minimap marker color for errors.
         */
        errorHighlight?: Hwb;
        /**
         * Minimap marker color for find matches. In light and dark themes, the
         * default uses the overview ruler search match color at 80% opacity.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchHighlight?: Hwb;
        /**
         * Opacity of foreground elements rendered in the minimap. For example,
         * "#000000c0" will render the elements with 75% opacity.
         */
        foregroundOpacity?: Hwb;
        /**
         * Minimap marker color for infos.
         */
        infoHighlight?: Hwb;
        /**
         * Minimap marker color for the editor selection.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        selectionHighlight?: Hwb;
        /**
         * Minimap marker color for repeating editor selections.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        selectionOccurrenceHighlight?: Hwb;
        /**
         * Minimap marker color for warnings.
         */
        warningHighlight?: Hwb;
    }>;
    minimapGutter?: Readonly<{
        /**
         * Minimap gutter background color for lines that are added.
         */
        addedBackground?: Hwb;
        /**
         * Minimap gutter background color for lines that are deleted.
         */
        deletedBackground?: Hwb;
        /**
         * Minimap gutter background color for lines that are modified.
         */
        modifiedBackground?: Hwb;
    }>;
    minimapSlider?: Readonly<{
        /**
         * Minimap slider background color when clicked on.
         */
        activeBackground?: Hwb;
        /**
         * Minimap slider background color.
         */
        background?: Hwb;
        /**
         * Minimap slider background color when hovering.
         */
        hoverBackground?: Hwb;
    }>;
    modernActivityBar?: Readonly<{
        /**
         * Background color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.activeBackground' is deprecated. Use
         * 'modernActivityBarItem.activeBackground' instead.
         */
        activeBackground?: Hwb;
        /**
         * Foreground color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.activeForeground' is deprecated. Use
         * 'modernActivityBarItem.activeForeground' instead.
         */
        activeForeground?: Hwb;
        /**
         * Background color of the Activity bar in the default side position when
         * the modern UI is enabled.
         */
        background?: Hwb;
        /**
         * Border color of the Activity bar in the default side position when the
         * modern UI is enabled.
         */
        border?: Hwb;
        /**
         * Background color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.hoverBackground' is deprecated. Use
         * 'modernActivityBarItem.hoverBackground' instead.
         */
        hoverBackground?: Hwb;
        /**
         * Foreground color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         *
         * @deprecated 'modernActivityBar.hoverForeground' is deprecated. Use
         * 'modernActivityBarItem.hoverForeground' instead.
         */
        hoverForeground?: Hwb;
        /**
         * Background color of the Activity bar in an inactive window when it is in
         * the default side position and the modern UI is enabled.
         */
        inactiveBackground?: Hwb;
    }>;
    modernActivityBarItem?: Readonly<{
        /**
         * Background color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         */
        activeBackground?: Hwb;
        /**
         * Foreground color of active Activity bar items in the default side
         * position when the modern UI is enabled.
         */
        activeForeground?: Hwb;
        /**
         * Background color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         */
        hoverBackground?: Hwb;
        /**
         * Foreground color of Activity bar items in the default side position when
         * hovering and the modern UI is enabled.
         */
        hoverForeground?: Hwb;
    }>;
    modernEditorTab?: Readonly<{
        /**
         * Opaque background color of tab actions on active editor tabs when the
         * modern tab style is enabled.
         */
        activeActionBackground?: Hwb;
        /**
         * Background color of active editor tabs when the modern tab style is
         * enabled.
         */
        activeBackground?: Hwb;
        /**
         * Foreground color of active editor tabs when the modern tab style is
         * enabled.
         */
        activeForeground?: Hwb;
        /**
         * Opaque background color of tab actions on active editor tabs when
         * hovering and the modern tab style is enabled.
         */
        activeHoverActionBackground?: Hwb;
        /**
         * Background color of active editor tabs when hovering and the modern tab
         * style is enabled.
         */
        activeHoverBackground?: Hwb;
        /**
         * Opaque background color of tab actions on editor tabs when hovering and
         * the modern tab style is enabled.
         */
        hoverActionBackground?: Hwb;
        /**
         * Background color of editor tabs when hovering and the modern tab style is
         * enabled.
         */
        hoverBackground?: Hwb;
        /**
         * Foreground color of editor tabs when hovering and the modern tab style is
         * enabled.
         */
        hoverForeground?: Hwb;
        /**
         * Background color of inactive editor tabs when the modern tab style is
         * enabled.
         */
        inactiveBackground?: Hwb;
        /**
         * Opaque background color of tab actions on selected editor tabs when the
         * modern tab style is enabled.
         */
        selectedActionBackground?: Hwb;
    }>;
    modernPanel?: Readonly<{
        /**
         * Border color of the panel surface when the modern UI is enabled.
         */
        border?: Hwb;
    }>;
    modernSash?: Readonly<{
        /**
         * Color of the grip handles marking the resizable boundaries between
         * workbench parts when the modern UI is enabled.
         */
        gripForeground?: Hwb;
    }>;
    modernSideBar?: Readonly<{
        /**
         * Background color of the primary and secondary side bar surfaces when the
         * modern UI is enabled.
         */
        background?: Hwb;
        /**
         * Border color of the primary and secondary side bar surfaces when the
         * modern UI is enabled.
         */
        border?: Hwb;
        /**
         * Foreground color of the primary and secondary side bar surfaces when the
         * modern UI is enabled.
         */
        foreground?: Hwb;
    }>;
    modernTab?: Readonly<{
        /**
         * Background color of active tabs when the modern tab style is enabled.
         */
        activeBackground?: Hwb;
        /**
         * Foreground color of active tabs when the modern tab style is enabled.
         */
        activeForeground?: Hwb;
        /**
         * Background color of tabs when hovering and the modern tab style is
         * enabled.
         */
        hoverBackground?: Hwb;
        /**
         * Foreground color of tabs when hovering and the modern tab style is
         * enabled.
         */
        hoverForeground?: Hwb;
    }>;
    modernUI?: Readonly<{
        /**
         * Background color of the shell visible around floating workbench surfaces
         * when the window is inactive and the modern UI is enabled.
         */
        inactiveShellBackground?: Hwb;
        /**
         * Background color of the shell visible around floating workbench surfaces
         * when the modern UI is enabled.
         */
        shellBackground?: Hwb;
    }>;
    multiDiffEditor?: Readonly<{
        /**
         * The background color of the multi file diff editor.
         */
        background?: Hwb;
        /**
         * The border color of the multi file diff editor.
         */
        border?: Hwb;
        /**
         * The background color of the diff editor's header.
         */
        headerBackground?: Hwb;
    }>;
    notebook?: Readonly<{
        /**
         * The border color for notebook cells.
         */
        cellBorderColor?: Hwb;
        /**
         * Cell editor background color.
         */
        cellEditorBackground?: Hwb;
        /**
         * The background color of a cell when the cell is hovered.
         */
        cellHoverBackground?: Hwb;
        /**
         * The color of the notebook cell insertion indicator.
         */
        cellInsertionIndicator?: Hwb;
        /**
         * The background color of notebook cell status bar items.
         */
        cellStatusBarItemHoverBackground?: Hwb;
        /**
         * The color of the separator in the cell bottom toolbar.
         */
        cellToolbarSeparator?: Hwb;
        /**
         * Notebook background color.
         */
        editorBackground?: Hwb;
        /**
         * The background color of a cell when the cell is focused.
         */
        focusedCellBackground?: Hwb;
        /**
         * The color of the cell's focus indicator borders when the cell is focused.
         */
        focusedCellBorder?: Hwb;
        /**
         * The color of the notebook cell editor border.
         */
        focusedEditorBorder?: Hwb;
        /**
         * The color of the cell's top and bottom border when a cell is focused
         * while the primary focus is outside of the editor.
         */
        inactiveFocusedCellBorder?: Hwb;
        /**
         * The color of the cell's borders when multiple cells are selected.
         */
        inactiveSelectedCellBorder?: Hwb;
        /**
         * The color of the notebook output container background.
         */
        outputContainerBackgroundColor?: Hwb;
        /**
         * The border color of the notebook output container.
         */
        outputContainerBorderColor?: Hwb;
        /**
         * The background color of a cell when the cell is selected.
         */
        selectedCellBackground?: Hwb;
        /**
         * The color of the cell's top and bottom border when the cell is selected
         * but not focused.
         */
        selectedCellBorder?: Hwb;
        /**
         * Background color of highlighted cell.
         */
        symbolHighlightBackground?: Hwb;
    }>;
    notebookEditorOverviewRuler?: Readonly<{
        /**
         * The color of the running cell decoration in the notebook editor overview
         * ruler.
         */
        runningCellForeground?: Hwb;
    }>;
    notebookScrollbarSlider?: Readonly<{
        /**
         * Notebook scrollbar slider background color when clicked on.
         */
        activeBackground?: Hwb;
        /**
         * Notebook scrollbar slider background color.
         */
        background?: Hwb;
        /**
         * Notebook scrollbar slider background color when hovering.
         */
        hoverBackground?: Hwb;
    }>;
    notebookStatusErrorIcon?: Readonly<{
        /**
         * The error icon color of notebook cells in the cell status bar.
         */
        foreground?: Hwb;
    }>;
    notebookStatusRunningIcon?: Readonly<{
        /**
         * The running icon color of notebook cells in the cell status bar.
         */
        foreground?: Hwb;
    }>;
    notebookStatusSuccessIcon?: Readonly<{
        /**
         * The error icon color of notebook cells in the cell status bar.
         */
        foreground?: Hwb;
    }>;
    notificationCenter?: Readonly<{
        /**
         * Notifications center border color. Notifications slide in from the bottom
         * right of the window.
         */
        border?: Hwb;
    }>;
    notificationCenterHeader?: Readonly<{
        /**
         * Notifications center header background color. Notifications slide in from
         * the bottom right of the window.
         */
        background?: Hwb;
        /**
         * Notifications center header foreground color. Notifications slide in from
         * the bottom right of the window.
         */
        foreground?: Hwb;
    }>;
    notificationLink?: Readonly<{
        /**
         * Notification links foreground color. Notifications slide in from the
         * bottom right of the window.
         */
        foreground?: Hwb;
    }>;
    notifications?: Readonly<{
        /**
         * Notifications background color. Notifications slide in from the bottom
         * right of the window.
         */
        background?: Hwb;
        /**
         * Notifications border color separating from other notifications in the
         * notifications center. Notifications slide in from the bottom right of the
         * window.
         */
        border?: Hwb;
        /**
         * Notifications foreground color. Notifications slide in from the bottom
         * right of the window.
         */
        foreground?: Hwb;
    }>;
    notificationsErrorIcon?: Readonly<{
        /**
         * The color used for the icon of error notifications. Notifications slide
         * in from the bottom right of the window.
         */
        foreground?: Hwb;
    }>;
    notificationsInfoIcon?: Readonly<{
        /**
         * The color used for the icon of info notifications. Notifications slide in
         * from the bottom right of the window.
         */
        foreground?: Hwb;
    }>;
    notificationsWarningIcon?: Readonly<{
        /**
         * The color used for the icon of warning notifications. Notifications slide
         * in from the bottom right of the window.
         */
        foreground?: Hwb;
    }>;
    notificationToast?: Readonly<{
        /**
         * Notification toast border color. Notifications slide in from the bottom
         * right of the window.
         */
        border?: Hwb;
    }>;
    outputView?: Readonly<{
        /**
         * Output view background color.
         */
        background?: Hwb;
    }>;
    outputViewStickyScroll?: Readonly<{
        /**
         * Output view sticky scroll background color.
         */
        background?: Hwb;
    }>;
    panel?: Readonly<{
        /**
         * Panel background color. Panels are shown below the editor area and
         * contain views like output and integrated terminal.
         */
        background?: Hwb;
        /**
         * Panel border color to separate the panel from the editor. Panels are
         * shown below the editor area and contain views like output and integrated
         * terminal.
         */
        border?: Hwb;
        /**
         * Drag and drop feedback color for the panel titles. Panels are shown below
         * the editor area and contain views like output and integrated terminal.
         */
        dropBorder?: Hwb;
    }>;
    panelInput?: Readonly<{
        /**
         * Input box border for inputs in the panel.
         */
        border?: Hwb;
    }>;
    panelSection?: Readonly<{
        /**
         * Panel section border color used when multiple views are stacked
         * horizontally in the panel. Panels are shown below the editor area and
         * contain views like output and integrated terminal. Panel sections are
         * views nested within the panels.
         */
        border?: Hwb;
        /**
         * Drag and drop feedback color for the panel sections. The color should
         * have transparency so that the panel sections can still shine through.
         * Panels are shown below the editor area and contain views like output and
         * integrated terminal. Panel sections are views nested within the panels.
         */
        dropBackground?: Hwb;
    }>;
    panelSectionHeader?: Readonly<{
        /**
         * Panel section header background color. Panels are shown below the editor
         * area and contain views like output and integrated terminal. Panel
         * sections are views nested within the panels.
         */
        background?: Hwb;
        /**
         * Panel section header border color used when multiple views are stacked
         * vertically in the panel. Panels are shown below the editor area and
         * contain views like output and integrated terminal. Panel sections are
         * views nested within the panels.
         */
        border?: Hwb;
        /**
         * Panel section header foreground color. Panels are shown below the editor
         * area and contain views like output and integrated terminal. Panel
         * sections are views nested within the panels.
         */
        foreground?: Hwb;
    }>;
    panelStickyScroll?: Readonly<{
        /**
         * Background color of sticky scroll in the panel.
         */
        background?: Hwb;
        /**
         * Border color of sticky scroll in the panel.
         */
        border?: Hwb;
        /**
         * Shadow color of sticky scroll in the panel.
         */
        shadow?: Hwb;
    }>;
    panelTitle?: Readonly<{
        /**
         * Border color for the active panel title. Panels are shown below the
         * editor area and contain views like output and integrated terminal.
         */
        activeBorder?: Hwb;
        /**
         * Title color for the active panel. Panels are shown below the editor area
         * and contain views like output and integrated terminal.
         */
        activeForeground?: Hwb;
        /**
         * Panel title border color on the bottom, separating the title from the
         * views. Panels are shown below the editor area and contain views like
         * output and integrated terminal.
         */
        border?: Hwb;
        /**
         * Border color of connected panel tabs when the modern UI is enabled.
         */
        connectedTabsBorder?: Hwb;
        /**
         * Title color for the inactive panel. Panels are shown below the editor
         * area and contain views like output and integrated terminal.
         */
        inactiveForeground?: Hwb;
    }>;
    panelTitleBadge?: Readonly<{
        /**
         * Panel title badge background color. Panels are shown below the editor
         * area and contain views like output and integrated terminal.
         */
        background?: Hwb;
        /**
         * Panel title badge foreground color. Panels are shown below the editor
         * area and contain views like output and integrated terminal.
         */
        foreground?: Hwb;
    }>;
    peekView?: Readonly<{
        /**
         * Color of the peek view borders and arrow.
         */
        border?: Hwb;
    }>;
    peekViewEditor?: Readonly<{
        /**
         * Background color of the peek view editor.
         */
        background?: Hwb;
        /**
         * Match highlight color in the peek view editor.
         */
        matchHighlightBackground?: Hwb;
        /**
         * Match highlight border in the peek view editor.
         */
        matchHighlightBorder?: Hwb;
    }>;
    peekViewEditorGutter?: Readonly<{
        /**
         * Background color of the gutter in the peek view editor.
         */
        background?: Hwb;
    }>;
    peekViewEditorStickyScroll?: Readonly<{
        /**
         * Background color of sticky scroll in the peek view editor.
         */
        background?: Hwb;
    }>;
    peekViewEditorStickyScrollGutter?: Readonly<{
        /**
         * Background color of the gutter part of sticky scroll in the peek view
         * editor.
         */
        background?: Hwb;
    }>;
    peekViewResult?: Readonly<{
        /**
         * Background color of the peek view result list.
         */
        background?: Hwb;
        /**
         * Foreground color for file nodes in the peek view result list.
         */
        fileForeground?: Hwb;
        /**
         * Foreground color for line nodes in the peek view result list.
         */
        lineForeground?: Hwb;
        /**
         * Match highlight color in the peek view result list.
         */
        matchHighlightBackground?: Hwb;
        /**
         * Background color of the selected entry in the peek view result list.
         */
        selectionBackground?: Hwb;
        /**
         * Foreground color of the selected entry in the peek view result list.
         */
        selectionForeground?: Hwb;
    }>;
    peekViewTitle?: Readonly<{
        /**
         * Background color of the peek view title area.
         */
        background?: Hwb;
    }>;
    peekViewTitleDescription?: Readonly<{
        /**
         * Color of the peek view title info.
         */
        foreground?: Hwb;
    }>;
    peekViewTitleLabel?: Readonly<{
        /**
         * Color of the peek view title.
         */
        foreground?: Hwb;
    }>;
    pickerGroup?: Readonly<{
        /**
         * Quick picker color for grouping borders.
         */
        border?: Hwb;
        /**
         * Quick picker color for grouping labels.
         */
        foreground?: Hwb;
    }>;
    ports?: Readonly<{
        /**
         * The color of the icon for a port that has an associated running process.
         */
        iconRunningProcessForeground?: Hwb;
    }>;
    problemsErrorIcon?: Readonly<{
        /**
         * The color used for the problems error icon.
         */
        foreground?: Hwb;
    }>;
    problemsInfoIcon?: Readonly<{
        /**
         * The color used for the problems info icon.
         */
        foreground?: Hwb;
    }>;
    problemsWarningIcon?: Readonly<{
        /**
         * The color used for the problems warning icon.
         */
        foreground?: Hwb;
    }>;
    profileBadge?: Readonly<{
        /**
         * Profile badge background color. The profile badge shows on top of the
         * settings gear icon in the activity bar.
         */
        background?: Hwb;
        /**
         * Profile badge foreground color. The profile badge shows on top of the
         * settings gear icon in the activity bar.
         */
        foreground?: Hwb;
    }>;
    profiles?: Readonly<{
        /**
         * The color of the Profiles editor splitview sash border.
         */
        sashBorder?: Hwb;
    }>;
    progressBar?: Readonly<{
        /**
         * Background color of the progress bar that can show for long running
         * operations.
         */
        background?: Hwb;
    }>;
    quickInput?: Readonly<{
        /**
         * Quick picker background color. The quick picker widget is the container
         * for pickers like the command palette.
         */
        background?: Hwb;
        /**
         * Quick picker foreground color. The quick picker widget is the container
         * for pickers like the command palette.
         */
        foreground?: Hwb;
        /**
         * No description in VS Code.
         *
         * @deprecated Please use quickInputList.focusBackground instead.
         */
        'list.focusBackground'?: Hwb;
    }>;
    quickInputList?: Readonly<{
        /**
         * Quick picker background color for the focused item.
         */
        focusBackground?: Hwb;
        /**
         * Quick picker foreground color for the focused item.
         */
        focusForeground?: Hwb;
        /**
         * Quick picker foreground color of the match highlights on the focused
         * item.
         */
        focusHighlightForeground?: Hwb;
        /**
         * Quick picker icon foreground color for the focused item.
         */
        focusIconForeground?: Hwb;
    }>;
    quickInputTitle?: Readonly<{
        /**
         * Quick picker title background color. The quick picker widget is the
         * container for pickers like the command palette.
         */
        background?: Hwb;
    }>;
    radio?: Readonly<{
        /**
         * Background color of active radio option.
         */
        activeBackground?: Hwb;
        /**
         * Border color of the active radio option.
         */
        activeBorder?: Hwb;
        /**
         * Foreground color of active radio option.
         */
        activeForeground?: Hwb;
        /**
         * Background color of inactive radio option.
         */
        inactiveBackground?: Hwb;
        /**
         * Border color of the inactive radio option.
         */
        inactiveBorder?: Hwb;
        /**
         * Foreground color of inactive radio option.
         */
        inactiveForeground?: Hwb;
        /**
         * Background color of inactive active radio option when hovering.
         */
        inactiveHoverBackground?: Hwb;
    }>;
    sash?: Readonly<{
        /**
         * Border color of active sashes.
         */
        hoverBorder?: Hwb;
    }>;
    scmGraph?: Readonly<{
        /**
         * Source control graph foreground color (1).
         */
        foreground1?: Hwb;
        /**
         * Source control graph foreground color (2).
         */
        foreground2?: Hwb;
        /**
         * Source control graph foreground color (3).
         */
        foreground3?: Hwb;
        /**
         * Source control graph foreground color (4).
         */
        foreground4?: Hwb;
        /**
         * Source control graph foreground color (5).
         */
        foreground5?: Hwb;
        /**
         * History item base reference color.
         */
        historyItemBaseRefColor?: Hwb;
        /**
         * History item hover additions foreground color.
         */
        historyItemHoverAdditionsForeground?: Hwb;
        /**
         * History item hover default label background color.
         */
        historyItemHoverDefaultLabelBackground?: Hwb;
        /**
         * History item hover default label foreground color.
         */
        historyItemHoverDefaultLabelForeground?: Hwb;
        /**
         * History item hover deletions foreground color.
         */
        historyItemHoverDeletionsForeground?: Hwb;
        /**
         * History item hover label foreground color.
         */
        historyItemHoverLabelForeground?: Hwb;
        /**
         * History item reference color.
         */
        historyItemRefColor?: Hwb;
        /**
         * History item remote reference color.
         */
        historyItemRemoteRefColor?: Hwb;
    }>;
    scrollbar?: Readonly<{
        /**
         * Scrollbar track background color.
         */
        background?: Hwb;
        /**
         * Scrollbar shadow to indicate that the view is scrolled.
         */
        shadow?: Hwb;
    }>;
    scrollbarSlider?: Readonly<{
        /**
         * Scrollbar slider background color when clicked on.
         */
        activeBackground?: Hwb;
        /**
         * Scrollbar slider background color.
         */
        background?: Hwb;
        /**
         * Scrollbar slider background color when hovering.
         */
        hoverBackground?: Hwb;
    }>;
    search?: Readonly<{
        /**
         * Color of the text in the search viewlet's completion message.
         */
        resultsInfoForeground?: Hwb;
    }>;
    searchEditor?: Readonly<{
        /**
         * Color of the Search Editor query matches.
         */
        findMatchBackground?: Hwb;
        /**
         * Border color of the Search Editor query matches.
         */
        findMatchBorder?: Hwb;
        /**
         * Search editor text input box border.
         */
        textInputBorder?: Hwb;
    }>;
    selection?: Readonly<{
        /**
         * The background color of text selections in the workbench (e.g. for input
         * fields or text areas). Note that this does not apply to selections within
         * the editor.
         */
        background?: Hwb;
    }>;
    settings?: Readonly<{
        /**
         * Settings editor checkbox background.
         */
        checkboxBackground?: Hwb;
        /**
         * Settings editor checkbox border.
         */
        checkboxBorder?: Hwb;
        /**
         * Settings editor checkbox foreground.
         */
        checkboxForeground?: Hwb;
        /**
         * Settings editor dropdown background.
         */
        dropdownBackground?: Hwb;
        /**
         * Settings editor dropdown border.
         */
        dropdownBorder?: Hwb;
        /**
         * Settings editor dropdown foreground.
         */
        dropdownForeground?: Hwb;
        /**
         * Settings editor dropdown list border. This surrounds the options and
         * separates the options from the description.
         */
        dropdownListBorder?: Hwb;
        /**
         * The background color of a settings row when focused.
         */
        focusedRowBackground?: Hwb;
        /**
         * The color of the row's top and bottom border when the row is focused.
         */
        focusedRowBorder?: Hwb;
        /**
         * The color of the header container border.
         */
        headerBorder?: Hwb;
        /**
         * The foreground color for a section header or active title.
         */
        headerForeground?: Hwb;
        /**
         * The color of the modified setting indicator.
         */
        modifiedItemIndicator?: Hwb;
        /**
         * Settings editor number input box background.
         */
        numberInputBackground?: Hwb;
        /**
         * Settings editor number input box border.
         */
        numberInputBorder?: Hwb;
        /**
         * Settings editor number input box foreground.
         */
        numberInputForeground?: Hwb;
        /**
         * The background color of a settings row when hovered.
         */
        rowHoverBackground?: Hwb;
        /**
         * The color of the Settings editor splitview sash border.
         */
        sashBorder?: Hwb;
        /**
         * The foreground color for a section header or hovered title.
         */
        settingsHeaderHoverForeground?: Hwb;
        /**
         * Settings editor text input box background.
         */
        textInputBackground?: Hwb;
        /**
         * Settings editor text input box border.
         */
        textInputBorder?: Hwb;
        /**
         * Settings editor text input box foreground.
         */
        textInputForeground?: Hwb;
    }>;
    sideBar?: Readonly<{
        /**
         * Side bar background color. The side bar is the container for views like
         * explorer and search.
         */
        background?: Hwb;
        /**
         * Side bar border color on the side separating to the editor. The side bar
         * is the container for views like explorer and search.
         */
        border?: Hwb;
        /**
         * Drag and drop feedback color for the side bar sections. The color should
         * have transparency so that the side bar sections can still shine through.
         * The side bar is the container for views like explorer and search. Side
         * bar sections are views nested within the side bar.
         */
        dropBackground?: Hwb;
        /**
         * Side bar foreground color. The side bar is the container for views like
         * explorer and search.
         */
        foreground?: Hwb;
    }>;
    sideBarActivityBarTop?: Readonly<{
        /**
         * Border color between the activity bar at the top/bottom and the views.
         */
        border?: Hwb;
    }>;
    sideBarSectionHeader?: Readonly<{
        /**
         * Side bar section header background color. The side bar is the container
         * for views like explorer and search. Side bar sections are views nested
         * within the side bar.
         */
        background?: Hwb;
        /**
         * Side bar section header border color. The side bar is the container for
         * views like explorer and search. Side bar sections are views nested within
         * the side bar.
         */
        border?: Hwb;
        /**
         * Side bar section header foreground color. The side bar is the container
         * for views like explorer and search. Side bar sections are views nested
         * within the side bar.
         */
        foreground?: Hwb;
    }>;
    sideBarStickyScroll?: Readonly<{
        /**
         * Background color of sticky scroll in the side bar.
         */
        background?: Hwb;
        /**
         * Border color of sticky scroll in the side bar.
         */
        border?: Hwb;
        /**
         * Shadow color of sticky scroll in the side bar.
         */
        shadow?: Hwb;
    }>;
    sideBarTitle?: Readonly<{
        /**
         * Side bar title background color. The side bar is the container for views
         * like explorer and search.
         */
        background?: Hwb;
        /**
         * Side bar title border color on the bottom, separating the title from the
         * views. The side bar is the container for views like explorer and search.
         */
        border?: Hwb;
        /**
         * Border color of connected tabs in the primary and secondary side bars
         * when the modern UI is enabled.
         */
        connectedTabsBorder?: Hwb;
        /**
         * Side bar title foreground color. The side bar is the container for views
         * like explorer and search.
         */
        foreground?: Hwb;
    }>;
    sideBySideEditor?: Readonly<{
        /**
         * Color to separate two editors from each other when shown side by side in
         * an editor group from top to bottom.
         */
        horizontalBorder?: Hwb;
        /**
         * Color to separate two editors from each other when shown side by side in
         * an editor group from left to right.
         */
        verticalBorder?: Hwb;
    }>;
    simpleFindWidget?: Readonly<{
        /**
         * Border color of the sash border.
         */
        sashBorder?: Hwb;
    }>;
    statusBar?: Readonly<{
        /**
         * Status bar background color when a workspace or folder is opened. The
         * status bar is shown in the bottom of the window.
         */
        background?: Hwb;
        /**
         * Status bar border color separating to the sidebar and editor. The status
         * bar is shown in the bottom of the window.
         */
        border?: Hwb;
        /**
         * Status bar background color when a program is being debugged. The status
         * bar is shown in the bottom of the window.
         */
        debuggingBackground?: Hwb;
        /**
         * Status bar border color separating to the sidebar and editor when a
         * program is being debugged. The status bar is shown in the bottom of the
         * window.
         */
        debuggingBorder?: Hwb;
        /**
         * Status bar foreground color when a program is being debugged. The status
         * bar is shown in the bottom of the window.
         */
        debuggingForeground?: Hwb;
        /**
         * Status bar border color when focused on keyboard navigation. The status
         * bar is shown in the bottom of the window.
         */
        focusBorder?: Hwb;
        /**
         * Status bar foreground color when a workspace or folder is opened. The
         * status bar is shown in the bottom of the window.
         */
        foreground?: Hwb;
        /**
         * Status bar background color when a workspace or folder is opened and the
         * window is inactive. Debugging and other background overrides take
         * precedence. If not set, the current status bar background is used.
         */
        inactiveBackground?: Hwb;
        /**
         * Status bar background color when no folder is opened. The status bar is
         * shown in the bottom of the window.
         */
        noFolderBackground?: Hwb;
        /**
         * Status bar border color separating to the sidebar and editor when no
         * folder is opened. The status bar is shown in the bottom of the window.
         */
        noFolderBorder?: Hwb;
        /**
         * Status bar foreground color when no folder is opened. The status bar is
         * shown in the bottom of the window.
         */
        noFolderForeground?: Hwb;
    }>;
    statusBarItem?: Readonly<{
        /**
         * Status bar item background color when clicking. The status bar is shown
         * in the bottom of the window.
         */
        activeBackground?: Hwb;
        /**
         * Status bar item background color when hovering an item that contains two
         * hovers. The status bar is shown in the bottom of the window.
         */
        compactHoverBackground?: Hwb;
        /**
         * Status bar error items background color. Error items stand out from other
         * status bar entries to indicate error conditions. The status bar is shown
         * in the bottom of the window.
         */
        errorBackground?: Hwb;
        /**
         * Status bar error items foreground color. Error items stand out from other
         * status bar entries to indicate error conditions. The status bar is shown
         * in the bottom of the window.
         */
        errorForeground?: Hwb;
        /**
         * Status bar error items background color when hovering. Error items stand
         * out from other status bar entries to indicate error conditions. The
         * status bar is shown in the bottom of the window.
         */
        errorHoverBackground?: Hwb;
        /**
         * Status bar error items foreground color when hovering. Error items stand
         * out from other status bar entries to indicate error conditions. The
         * status bar is shown in the bottom of the window.
         */
        errorHoverForeground?: Hwb;
        /**
         * Status bar item border color when focused on keyboard navigation. The
         * status bar is shown in the bottom of the window.
         */
        focusBorder?: Hwb;
        /**
         * Status bar item background color when hovering. The status bar is shown
         * in the bottom of the window.
         */
        hoverBackground?: Hwb;
        /**
         * Status bar item foreground color when hovering. The status bar is shown
         * in the bottom of the window.
         */
        hoverForeground?: Hwb;
        /**
         * Status bar item background color when the workbench is offline.
         */
        offlineBackground?: Hwb;
        /**
         * Status bar item foreground color when the workbench is offline.
         */
        offlineForeground?: Hwb;
        /**
         * Status bar item background hover color when the workbench is offline.
         */
        offlineHoverBackground?: Hwb;
        /**
         * Status bar item foreground hover color when the workbench is offline.
         */
        offlineHoverForeground?: Hwb;
        /**
         * Status bar prominent items background color. Prominent items stand out
         * from other status bar entries to indicate importance. The status bar is
         * shown in the bottom of the window.
         */
        prominentBackground?: Hwb;
        /**
         * Status bar prominent items foreground color. Prominent items stand out
         * from other status bar entries to indicate importance. The status bar is
         * shown in the bottom of the window.
         */
        prominentForeground?: Hwb;
        /**
         * Status bar prominent items background color when hovering. Prominent
         * items stand out from other status bar entries to indicate importance. The
         * status bar is shown in the bottom of the window.
         */
        prominentHoverBackground?: Hwb;
        /**
         * Status bar prominent items foreground color when hovering. Prominent
         * items stand out from other status bar entries to indicate importance. The
         * status bar is shown in the bottom of the window.
         */
        prominentHoverForeground?: Hwb;
        /**
         * Background color for the remote indicator on the status bar.
         */
        remoteBackground?: Hwb;
        /**
         * Foreground color for the remote indicator on the status bar.
         */
        remoteForeground?: Hwb;
        /**
         * Background color for the remote indicator on the status bar when
         * hovering.
         */
        remoteHoverBackground?: Hwb;
        /**
         * Foreground color for the remote indicator on the status bar when
         * hovering.
         */
        remoteHoverForeground?: Hwb;
        /**
         * Status bar warning items background color. Warning items stand out from
         * other status bar entries to indicate warning conditions. The status bar
         * is shown in the bottom of the window.
         */
        warningBackground?: Hwb;
        /**
         * Status bar warning items foreground color. Warning items stand out from
         * other status bar entries to indicate warning conditions. The status bar
         * is shown in the bottom of the window.
         */
        warningForeground?: Hwb;
        /**
         * Status bar warning items background color when hovering. Warning items
         * stand out from other status bar entries to indicate warning conditions.
         * The status bar is shown in the bottom of the window.
         */
        warningHoverBackground?: Hwb;
        /**
         * Status bar warning items foreground color when hovering. Warning items
         * stand out from other status bar entries to indicate warning conditions.
         * The status bar is shown in the bottom of the window.
         */
        warningHoverForeground?: Hwb;
    }>;
    surface?: Readonly<{
        /**
         * Background color of framed container surfaces ("cards"), such as the
         * floating workbench panels in the modern layout.
         */
        background?: Hwb;
        /**
         * Border color of framed container surfaces ("cards"), such as the floating
         * workbench panels in the modern layout.
         */
        border?: Hwb;
        /**
         * Foreground color of framed container surfaces ("cards"), such as the
         * floating workbench panels in the modern layout.
         */
        foreground?: Hwb;
    }>;
    symbolIcon?: Readonly<{
        /**
         * The foreground color for array symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        arrayForeground?: Hwb;
        /**
         * The foreground color for boolean symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        booleanForeground?: Hwb;
        /**
         * The foreground color for class symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        classForeground?: Hwb;
        /**
         * The foreground color for color symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        colorForeground?: Hwb;
        /**
         * The foreground color for constant symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        constantForeground?: Hwb;
        /**
         * The foreground color for constructor symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        constructorForeground?: Hwb;
        /**
         * The foreground color for enumerator symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        enumeratorForeground?: Hwb;
        /**
         * The foreground color for enumerator member symbols. These symbols appear
         * in the outline, breadcrumb, and suggest widget.
         */
        enumeratorMemberForeground?: Hwb;
        /**
         * The foreground color for event symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        eventForeground?: Hwb;
        /**
         * The foreground color for field symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        fieldForeground?: Hwb;
        /**
         * The foreground color for file symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        fileForeground?: Hwb;
        /**
         * The foreground color for folder symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        folderForeground?: Hwb;
        /**
         * The foreground color for function symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        functionForeground?: Hwb;
        /**
         * The foreground color for interface symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        interfaceForeground?: Hwb;
        /**
         * The foreground color for key symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        keyForeground?: Hwb;
        /**
         * The foreground color for keyword symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        keywordForeground?: Hwb;
        /**
         * The foreground color for method symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        methodForeground?: Hwb;
        /**
         * The foreground color for module symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        moduleForeground?: Hwb;
        /**
         * The foreground color for namespace symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        namespaceForeground?: Hwb;
        /**
         * The foreground color for null symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        nullForeground?: Hwb;
        /**
         * The foreground color for number symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        numberForeground?: Hwb;
        /**
         * The foreground color for object symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        objectForeground?: Hwb;
        /**
         * The foreground color for operator symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        operatorForeground?: Hwb;
        /**
         * The foreground color for package symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        packageForeground?: Hwb;
        /**
         * The foreground color for property symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        propertyForeground?: Hwb;
        /**
         * The foreground color for reference symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        referenceForeground?: Hwb;
        /**
         * The foreground color for snippet symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        snippetForeground?: Hwb;
        /**
         * The foreground color for string symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        stringForeground?: Hwb;
        /**
         * The foreground color for struct symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        structForeground?: Hwb;
        /**
         * The foreground color for text symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        textForeground?: Hwb;
        /**
         * The foreground color for type parameter symbols. These symbols appear in
         * the outline, breadcrumb, and suggest widget.
         */
        typeParameterForeground?: Hwb;
        /**
         * The foreground color for unit symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        unitForeground?: Hwb;
        /**
         * The foreground color for variable symbols. These symbols appear in the
         * outline, breadcrumb, and suggest widget.
         */
        variableForeground?: Hwb;
    }>;
    tab?: Readonly<{
        /**
         * Active tab background color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        activeBackground?: Hwb;
        /**
         * Border on the bottom of an active tab. Tabs are the containers for
         * editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        activeBorder?: Hwb;
        /**
         * Border to the top of an active tab. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        activeBorderTop?: Hwb;
        /**
         * Active tab foreground color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        activeForeground?: Hwb;
        /**
         * Border on the top of modified active tabs in an active group. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        activeModifiedBorder?: Hwb;
        /**
         * Border around tabs. Tabs are the containers for editors in the editor
         * area. Multiple tabs can be opened in one editor group. There can be
         * multiple editor groups.
         */
        border?: Hwb;
        /**
         * Color of dividers between tabs.
         */
        divider?: Hwb;
        /**
         * Border between tabs to indicate that a tab can be inserted between two
         * tabs. Tabs are the containers for editors in the editor area. Multiple
         * tabs can be opened in one editor group. There can be multiple editor
         * groups.
         */
        dragAndDropBorder?: Hwb;
        /**
         * Tab background color when hovering. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        hoverBackground?: Hwb;
        /**
         * Border to highlight tabs when hovering. Tabs are the containers for
         * editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        hoverBorder?: Hwb;
        /**
         * Tab foreground color when hovering. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        hoverForeground?: Hwb;
        /**
         * Inactive tab background color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        inactiveBackground?: Hwb;
        /**
         * Inactive tab foreground color in an active group. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        inactiveForeground?: Hwb;
        /**
         * Border on the top of modified inactive tabs in an active group. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        inactiveModifiedBorder?: Hwb;
        /**
         * Border to separate pinned tabs from other tabs. Tabs are the containers
         * for editors in the editor area. Multiple tabs can be opened in one editor
         * group. There can be multiple editor groups.
         */
        lastPinnedBorder?: Hwb;
        /**
         * Background of a selected tab. Tabs are the containers for editors in the
         * editor area. Multiple tabs can be opened in one editor group. There can
         * be multiple editor groups.
         */
        selectedBackground?: Hwb;
        /**
         * Border to the top of a selected tab. Tabs are the containers for editors
         * in the editor area. Multiple tabs can be opened in one editor group.
         * There can be multiple editor groups.
         */
        selectedBorderTop?: Hwb;
        /**
         * Foreground of a selected tab. Tabs are the containers for editors in the
         * editor area. Multiple tabs can be opened in one editor group. There can
         * be multiple editor groups.
         */
        selectedForeground?: Hwb;
        /**
         * Active tab background color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedActiveBackground?: Hwb;
        /**
         * Border on the bottom of an active tab in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedActiveBorder?: Hwb;
        /**
         * Border to the top of an active tab in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedActiveBorderTop?: Hwb;
        /**
         * Active tab foreground color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedActiveForeground?: Hwb;
        /**
         * Border on the top of modified active tabs in an unfocused group. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        unfocusedActiveModifiedBorder?: Hwb;
        /**
         * Tab background color in an unfocused group when hovering. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedHoverBackground?: Hwb;
        /**
         * Border to highlight tabs in an unfocused group when hovering. Tabs are
         * the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        unfocusedHoverBorder?: Hwb;
        /**
         * Tab foreground color in an unfocused group when hovering. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedHoverForeground?: Hwb;
        /**
         * Inactive tab background color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedInactiveBackground?: Hwb;
        /**
         * Inactive tab foreground color in an unfocused group. Tabs are the
         * containers for editors in the editor area. Multiple tabs can be opened in
         * one editor group. There can be multiple editor groups.
         */
        unfocusedInactiveForeground?: Hwb;
        /**
         * Border on the top of modified inactive tabs in an unfocused group. Tabs
         * are the containers for editors in the editor area. Multiple tabs can be
         * opened in one editor group. There can be multiple editor groups.
         */
        unfocusedInactiveModifiedBorder?: Hwb;
    }>;
    terminal?: Readonly<{
        /**
         * 'Black' ANSI color in the terminal.
         */
        ansiBlack?: Hwb;
        /**
         * 'Blue' ANSI color in the terminal.
         */
        ansiBlue?: Hwb;
        /**
         * 'BrightBlack' ANSI color in the terminal.
         */
        ansiBrightBlack?: Hwb;
        /**
         * 'BrightBlue' ANSI color in the terminal.
         */
        ansiBrightBlue?: Hwb;
        /**
         * 'BrightCyan' ANSI color in the terminal.
         */
        ansiBrightCyan?: Hwb;
        /**
         * 'BrightGreen' ANSI color in the terminal.
         */
        ansiBrightGreen?: Hwb;
        /**
         * 'BrightMagenta' ANSI color in the terminal.
         */
        ansiBrightMagenta?: Hwb;
        /**
         * 'BrightRed' ANSI color in the terminal.
         */
        ansiBrightRed?: Hwb;
        /**
         * 'BrightWhite' ANSI color in the terminal.
         */
        ansiBrightWhite?: Hwb;
        /**
         * 'BrightYellow' ANSI color in the terminal.
         */
        ansiBrightYellow?: Hwb;
        /**
         * 'Cyan' ANSI color in the terminal.
         */
        ansiCyan?: Hwb;
        /**
         * 'Green' ANSI color in the terminal.
         */
        ansiGreen?: Hwb;
        /**
         * 'Magenta' ANSI color in the terminal.
         */
        ansiMagenta?: Hwb;
        /**
         * 'Red' ANSI color in the terminal.
         */
        ansiRed?: Hwb;
        /**
         * 'White' ANSI color in the terminal.
         */
        ansiWhite?: Hwb;
        /**
         * 'Yellow' ANSI color in the terminal.
         */
        ansiYellow?: Hwb;
        /**
         * The background color of the terminal, this allows coloring the terminal
         * differently to the panel.
         */
        background?: Hwb;
        /**
         * The color of the border that separates split panes within the terminal.
         * This defaults to panel.border.
         */
        border?: Hwb;
        /**
         * Background color when dragging on top of terminals. The color should have
         * transparency so that the terminal contents can still shine through.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        dropBackground?: Hwb;
        /**
         * Color of the current search match in the terminal. The color must not be
         * opaque so as not to hide underlying terminal content.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchBackground?: Hwb;
        /**
         * Border color of the current search match in the terminal.
         */
        findMatchBorder?: Hwb;
        /**
         * Color of the other search matches in the terminal. The color must not be
         * opaque so as not to hide underlying terminal content.
         *
         * Needs transparency: an opaque value hides what lies under it.
         */
        findMatchHighlightBackground?: Hwb;
        /**
         * Border color of the other search matches in the terminal.
         */
        findMatchHighlightBorder?: Hwb;
        /**
         * The foreground color of the terminal.
         */
        foreground?: Hwb;
        /**
         * Highlight below the word for which a hover is shown. The color must not
         * be opaque so as not to hide underlying decorations.
         */
        hoverHighlightBackground?: Hwb;
        /**
         * The selection background color of the terminal when it does not have
         * focus.
         */
        inactiveSelectionBackground?: Hwb;
        /**
         * Foreground color of the terminal initial hint.
         */
        initialHintForeground?: Hwb;
        /**
         * The selection background color of the terminal.
         */
        selectionBackground?: Hwb;
        /**
         * The selection foreground color of the terminal. When this is null the
         * selection foreground will be retained and have the minimum contrast ratio
         * feature applied.
         */
        selectionForeground?: Hwb;
        /**
         * Border on the side of the terminal tab in the panel. This defaults to
         * tab.activeBorder.
         */
        'tab.activeBorder'?: Hwb;
    }>;
    terminalCommandDecoration?: Readonly<{
        /**
         * The default terminal command decoration background color.
         */
        defaultBackground?: Hwb;
        /**
         * The terminal command decoration background color for error commands.
         */
        errorBackground?: Hwb;
        /**
         * The terminal command decoration background color for successful commands.
         */
        successBackground?: Hwb;
    }>;
    terminalCommandGuide?: Readonly<{
        /**
         * The foreground color of the terminal command guide that appears to the
         * left of a command and its output on hover.
         */
        foreground?: Hwb;
    }>;
    terminalCursor?: Readonly<{
        /**
         * The background color of the terminal cursor. Allows customizing the color
         * of a character overlapped by a block cursor.
         */
        background?: Hwb;
        /**
         * The foreground color of the terminal cursor.
         */
        foreground?: Hwb;
    }>;
    terminalOverviewRuler?: Readonly<{
        /**
         * The overview ruler left-side border color.
         */
        border?: Hwb;
        /**
         * The overview ruler cursor color.
         */
        cursorForeground?: Hwb;
        /**
         * Overview ruler marker color for find matches in the terminal.
         */
        findMatchForeground?: Hwb;
    }>;
    terminalStickyScroll?: Readonly<{
        /**
         * The background color of the sticky scroll overlay in the terminal.
         */
        background?: Hwb;
        /**
         * The border of the sticky scroll overlay in the terminal.
         */
        border?: Hwb;
    }>;
    terminalStickyScrollHover?: Readonly<{
        /**
         * The background color of the sticky scroll overlay in the terminal when
         * hovered.
         */
        background?: Hwb;
    }>;
    terminalSymbolIcon?: Readonly<{
        /**
         * The foreground color for an alias icon. These icons will appear in the
         * terminal suggest widget.
         */
        aliasForeground?: Hwb;
        /**
         * The foreground color for an argument icon. These icons will appear in the
         * terminal suggest widget.
         */
        argumentForeground?: Hwb;
        /**
         * The foreground color for a branch icon. These icons will appear in the
         * terminal suggest widget.
         */
        branchForeground?: Hwb;
        /**
         * The foreground color for a commit icon. These icons will appear in the
         * terminal suggest widget.
         */
        commitForeground?: Hwb;
        /**
         * The foreground color for a file icon. These icons will appear in the
         * terminal suggest widget.
         */
        fileForeground?: Hwb;
        /**
         * The foreground color for an flag icon. These icons will appear in the
         * terminal suggest widget.
         */
        flagForeground?: Hwb;
        /**
         * The foreground color for a folder icon. These icons will appear in the
         * terminal suggest widget.
         */
        folderForeground?: Hwb;
        /**
         * The foreground color for an inline suggestion icon. These icons will
         * appear in the terminal suggest widget.
         */
        inlineSuggestionForeground?: Hwb;
        /**
         * The foreground color for a method icon. These icons will appear in the
         * terminal suggest widget.
         */
        methodForeground?: Hwb;
        /**
         * The foreground color for an option icon. These icons will appear in the
         * terminal suggest widget.
         */
        optionForeground?: Hwb;
        /**
         * The foreground color for an enum member icon. These icons will appear in
         * the terminal suggest widget.
         */
        optionValueForeground?: Hwb;
        /**
         * The foreground color for a completed pull request icon. These icons will
         * appear in the terminal suggest widget.
         */
        pullRequestDoneForeground?: Hwb;
        /**
         * The foreground color for a pull request icon. These icons will appear in
         * the terminal suggest widget.
         */
        pullRequestForeground?: Hwb;
        /**
         * The foreground color for a remote icon. These icons will appear in the
         * terminal suggest widget.
         */
        remoteForeground?: Hwb;
        /**
         * The foreground color for a stash icon. These icons will appear in the
         * terminal suggest widget.
         */
        stashForeground?: Hwb;
        /**
         * The foreground color for a symbolic link file icon. These icons will
         * appear in the terminal suggest widget.
         */
        symbolicLinkFileForeground?: Hwb;
        /**
         * The foreground color for a symbolic link folder icon. These icons will
         * appear in the terminal suggest widget.
         */
        symbolicLinkFolderForeground?: Hwb;
        /**
         * The foreground color for a plaintext suggestion. These icons will appear
         * in the terminal suggest widget.
         */
        symbolText?: Hwb;
        /**
         * The foreground color for a tag icon. These icons will appear in the
         * terminal suggest widget.
         */
        tagForeground?: Hwb;
    }>;
    testing?: Readonly<{
        /**
         * Background for the badge indicating execution count.
         */
        coverCountBadgeBackground?: Hwb;
        /**
         * Foreground for the badge indicating execution count.
         */
        coverCountBadgeForeground?: Hwb;
        /**
         * Background color of text that was covered.
         */
        coveredBackground?: Hwb;
        /**
         * Border color of text that was covered.
         */
        coveredBorder?: Hwb;
        /**
         * Gutter color of regions where code was covered.
         */
        coveredGutterBackground?: Hwb;
        /**
         * Minimap color of regions where code was covered.
         */
        coveredMinimapBackground?: Hwb;
        /**
         * Color for the 'Errored' icon in the test explorer.
         */
        iconErrored?: Hwb;
        /**
         * Retired color for the 'Errored' icon in the test explorer.
         */
        'iconErrored.retired'?: Hwb;
        /**
         * Color for the 'failed' icon in the test explorer.
         */
        iconFailed?: Hwb;
        /**
         * Retired color for the 'failed' icon in the test explorer.
         */
        'iconFailed.retired'?: Hwb;
        /**
         * Color for the 'passed' icon in the test explorer.
         */
        iconPassed?: Hwb;
        /**
         * Retired color for the 'passed' icon in the test explorer.
         */
        'iconPassed.retired'?: Hwb;
        /**
         * Color for the 'Queued' icon in the test explorer.
         */
        iconQueued?: Hwb;
        /**
         * Retired color for the 'Queued' icon in the test explorer.
         */
        'iconQueued.retired'?: Hwb;
        /**
         * Color for the 'Skipped' icon in the test explorer.
         */
        iconSkipped?: Hwb;
        /**
         * Retired color for the 'Skipped' icon in the test explorer.
         */
        'iconSkipped.retired'?: Hwb;
        /**
         * Color for the 'Unset' icon in the test explorer.
         */
        iconUnset?: Hwb;
        /**
         * Retired color for the 'Unset' icon in the test explorer.
         */
        'iconUnset.retired'?: Hwb;
        /**
         * Background color of test error messages shown inline in the editor.
         */
        'message.error.badgeBackground'?: Hwb;
        /**
         * Border color of test error messages shown inline in the editor.
         */
        'message.error.badgeBorder'?: Hwb;
        /**
         * Text color of test error messages shown inline in the editor.
         */
        'message.error.badgeForeground'?: Hwb;
        /**
         * Margin color beside error messages shown inline in the editor.
         */
        'message.error.lineBackground'?: Hwb;
        /**
         * Text color of test info messages shown inline in the editor.
         */
        'message.info.decorationForeground'?: Hwb;
        /**
         * Margin color beside info messages shown inline in the editor.
         */
        'message.info.lineBackground'?: Hwb;
        /**
         * Color of the peek view borders and arrow when peeking a logged message.
         */
        messagePeekBorder?: Hwb;
        /**
         * Color of the peek view borders and arrow when peeking a logged message.
         */
        messagePeekHeaderBackground?: Hwb;
        /**
         * Color of the peek view borders and arrow.
         */
        peekBorder?: Hwb;
        /**
         * Color of the peek view borders and arrow.
         */
        peekHeaderBackground?: Hwb;
        /**
         * Color for 'run' icons in the editor.
         */
        runAction?: Hwb;
        /**
         * Background color of text that was not covered.
         */
        uncoveredBackground?: Hwb;
        /**
         * Border color of text that was not covered.
         */
        uncoveredBorder?: Hwb;
        /**
         * Background of the widget shown for an uncovered branch.
         */
        uncoveredBranchBackground?: Hwb;
        /**
         * Gutter color of regions where code not covered.
         */
        uncoveredGutterBackground?: Hwb;
        /**
         * Minimap color of regions where code was not covered.
         */
        uncoveredMinimapBackground?: Hwb;
    }>;
    textBlockQuote?: Readonly<{
        /**
         * Background color for block quotes in text.
         */
        background?: Hwb;
        /**
         * Border color for block quotes in text.
         */
        border?: Hwb;
    }>;
    textCodeBlock?: Readonly<{
        /**
         * Background color for code blocks in text.
         */
        background?: Hwb;
    }>;
    textLink?: Readonly<{
        /**
         * Foreground color for links in text when clicked on and on mouse hover.
         */
        activeForeground?: Hwb;
        /**
         * Foreground color for links in text.
         */
        foreground?: Hwb;
    }>;
    textPreformat?: Readonly<{
        /**
         * Background color for preformatted text segments.
         */
        background?: Hwb;
        /**
         * Border color for preformatted text segments.
         */
        border?: Hwb;
        /**
         * Foreground color for preformatted text segments.
         */
        foreground?: Hwb;
    }>;
    textSeparator?: Readonly<{
        /**
         * Color for text separators.
         */
        foreground?: Hwb;
    }>;
    titleBar?: Readonly<{
        /**
         * Title bar background when the window is active.
         */
        activeBackground?: Hwb;
        /**
         * Title bar foreground when the window is active.
         */
        activeForeground?: Hwb;
        /**
         * Title bar border color.
         */
        border?: Hwb;
        /**
         * Title bar background when the window is inactive.
         */
        inactiveBackground?: Hwb;
        /**
         * Title bar foreground when the window is inactive.
         */
        inactiveForeground?: Hwb;
    }>;
    toolbar?: Readonly<{
        /**
         * Toolbar background when holding the mouse over actions.
         */
        activeBackground?: Hwb;
        /**
         * Toolbar background when hovering over actions using the mouse.
         */
        hoverBackground?: Hwb;
        /**
         * Toolbar outline when hovering over actions using the mouse.
         */
        hoverOutline?: Hwb;
    }>;
    tree?: Readonly<{
        /**
         * Tree stroke color for the indentation guides that are not active.
         */
        inactiveIndentGuidesStroke?: Hwb;
        /**
         * Tree stroke color for the indentation guides.
         */
        indentGuidesStroke?: Hwb;
        /**
         * Table border color between columns.
         */
        tableColumnsBorder?: Hwb;
        /**
         * Background color for odd table rows.
         */
        tableOddRowsBackground?: Hwb;
    }>;
    walkthrough?: Readonly<{
        /**
         * Foreground color of the heading of each walkthrough step.
         */
        'stepTitle.foreground'?: Hwb;
    }>;
    walkThrough?: Readonly<{
        /**
         * Background color for the embedded editors on the Interactive Playground.
         */
        embeddedEditorBackground?: Hwb;
    }>;
    welcomePage?: Readonly<{
        /**
         * Background color for the Welcome page.
         */
        background?: Hwb;
        /**
         * Foreground color for the Welcome page progress bars.
         */
        'progress.background'?: Hwb;
        /**
         * Background color for the Welcome page progress bars.
         */
        'progress.foreground'?: Hwb;
        /**
         * Background color for the tiles on the Welcome page.
         */
        tileBackground?: Hwb;
        /**
         * Border color for the tiles on the Welcome page.
         */
        tileBorder?: Hwb;
        /**
         * Hover background color for the tiles on the Welcome.
         */
        tileHoverBackground?: Hwb;
    }>;
    widget?: Readonly<{
        /**
         * Border color of widgets such as find/replace inside the editor.
         */
        border?: Hwb;
        /**
         * Shadow color of widgets such as find/replace inside the editor.
         */
        shadow?: Hwb;
    }>;
    window?: Readonly<{
        /**
         * The color used for the border of the window when it is active on macOS or
         * Linux. Requires custom title bar style and custom or hidden window
         * controls on Linux.
         */
        activeBorder?: Hwb;
        /**
         * The color used for the border of the window when it is inactive on macOS
         * or Linux. Requires custom title bar style and custom or hidden window
         * controls on Linux.
         */
        inactiveBorder?: Hwb;
    }>;
}>;
