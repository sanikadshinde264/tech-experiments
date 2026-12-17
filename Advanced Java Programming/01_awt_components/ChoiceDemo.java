import java.awt.*;
import java.awt.event.*;

public class ChoiceDemo extends Frame {
    // Create choice component and label
    private Choice choice;
    private Label label;

    public ChoiceDemo() {
        // Create the Frame
        setTitle("Simple AWT Choice Example");
        setSize(500, 250);
        setLayout(new FlowLayout());

        // Create a Choice component and add items
        choice = new Choice();
        choice.add("JAVA");
        choice.add("CPP");
        choice.add("PYTHON");

        // Create a Label to display the selected item
        label = new Label("Select an option");

        // Add an ItemListener to handle selection changes
        choice.addItemListener(new ItemListener() {
            @Override
            public void itemStateChanged(ItemEvent e) {
                // Get the selected item, its index, and the total number of items
                String selectedOption = choice.getSelectedItem();
                int selectedOptionIndex = choice.getSelectedIndex() + 1;
                int totalItems = choice.getItemCount();

                // Update the label with the selected option and its index
                label.setText("Selected: " + selectedOption +
                " | Index: " + selectedOptionIndex +
                " | Total Items: " + totalItems);
            }
        });

        // Add components to the Frame
        add(choice);
        add(label);

        // Set Frame visibility and close operation
        setVisible(true);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent we) {
                System.exit(0);
            }
        });
    }

    public static void main(String[] args) {
        new ChoiceDemo();
    }
}
