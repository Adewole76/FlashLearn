const AddCard = () => {
    return <section>
        <h3>Add Card</h3>
        <form>
            <label>
                Front
                <textarea placeholder=""></textarea>
            </label>
            <label>
                Back
                <textarea placeholder=""></textarea>
            </label>
            <footer>
                <p>Both sides are required</p>
                <button>Add Card</button>
            </footer>

        </form>
    </section>
}
export default AddCard