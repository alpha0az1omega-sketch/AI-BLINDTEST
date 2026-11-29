use crossterm::{event::{self, Event, KeyCode}, execute, terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen}};
use ratatui::{backend::CrosstermBackend, layout::{Constraint, Direction, Layout}, style::{Color, Modifier, Style}, text::{Line, Span}, widgets::{Block, Borders, Cell, Row, Table}, Terminal};
use serde::Deserialize; use std::io;

#[derive(Debug, Deserialize)] 
struct ScoreEntry { model: String, score: u32, notes: String }

fn main() -> Result<(), io::Error> {
    enable_raw_mode()?; 
    let mut stdout = io::stdout();
    execute!(stdout, EnterAlternateScreen)?;
    let backend = CrosstermBackend::new(stdout); 
    let mut terminal = Terminal::new(backend)?;
    
    let scores: Vec<ScoreEntry> = if let Ok(data) = std::fs::read_to_string("../../results/week-002/scores.json") { 
        serde_json::from_str(&data).unwrap_or_default() 
    } else { 
        Vec::new() 
    };
    
    loop {
        terminal.draw(|f| {
            let chunks = Layout::default().direction(Direction::Vertical).constraints([Constraint::Min(3), Constraint::Length(3)].as_ref()).split(f.area());
            let header = Row::new(vec!["Rank", "Model", "Score", "Notes"]).style(Style::default().fg(Color::Yellow).add_modifier(Modifier::BOLD));
            let rows: Vec<Row> = scores.iter().enumerate().map(|(i, e)| {
                let c = if e.score >= 80 { Color::Green } else if e.score >= 50 { Color::Yellow } else { Color::Red };
                Row::new(vec![
                    Cell::from(format!("#{}", i+1)), 
                    Cell::from(e.model.clone()), 
                    Cell::from(Span::styled(format!("{}/100", e.score), Style::default().fg(c).add_modifier(Modifier::BOLD))), 
                    Cell::from(e.notes.clone())
                ])
            }).collect();
            let table = Table::new(rows, [Constraint::Length(6), Constraint::Percentage(30), Constraint::Length(10), Constraint::Percentage(54)]).header(header).block(Block::default().borders(Borders::ALL).title(" AI-BLINDTEST Leaderboard "));
            f.render_widget(table, chunks[0]);
            f.render_widget(Block::default().borders(Borders::TOP).title(Line::from(vec![Span::styled("Press ", Style::default().fg(Color::Cyan)), Span::styled("q", Style::default().add_modifier(Modifier::BOLD).fg(Color::Cyan)), Span::styled(" to quit", Style::default().fg(Color::Cyan))])), chunks[1]);
        })?;
        if event::poll(std::time::Duration::from_millis(100))? { 
            if let Event::Key(key) = event::read()? { 
                if key.code == KeyCode::Char('q') { break; } 
            } 
        }
    }
    disable_raw_mode()?; 
    execute!(terminal.backend_mut(), LeaveAlternateScreen)?; 
    terminal.show_cursor()?; 
    Ok(())
}
